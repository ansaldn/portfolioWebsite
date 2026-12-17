###############################################################################
# Pricing-guide API (optional): CloudFront /api/* → Lambda function URL.
#
#   POST /api/pricing-request   emails the visitor a signed confirmation link
#   GET  /api/pricing-guide     returns their tailored PDF and emails David
#
# Off by default. Turn on with enable_pricing_api = true once the steps in
# infra/README.md ("Pricing guide") are done. Code lives in ../api.
#
# The function URL uses AWS_IAM auth and is only reachable through
# CloudFront's Origin Access Control: CloudFront signs each request, and the
# Lambda resource policy only trusts this distribution.
###############################################################################

locals {
  pricing_enabled = var.enable_pricing_api
  pricing_fn_name = "${replace(var.domain_name, ".", "-")}-pricing-api"
  pricing_from    = "${var.pricing_sender_local_part}@${var.domain_name}"
}

resource "random_password" "pricing_token_key" {
  count   = local.pricing_enabled ? 1 : 0
  length  = 64
  special = false
}

# --- Email: SES domain identity with DKIM, published in Route 53 -----------

resource "aws_sesv2_email_identity" "domain" {
  count          = local.pricing_enabled ? 1 : 0
  email_identity = var.domain_name
}

resource "aws_route53_record" "ses_dkim" {
  count   = local.pricing_enabled ? 3 : 0
  zone_id = data.aws_route53_zone.primary.zone_id
  name    = "${aws_sesv2_email_identity.domain[0].dkim_signing_attributes[0].tokens[count.index]}._domainkey.${var.domain_name}"
  type    = "CNAME"
  ttl     = 1800
  records = ["${aws_sesv2_email_identity.domain[0].dkim_signing_attributes[0].tokens[count.index]}.dkim.amazonses.com"]
}

# --- Lambda -------------------------------------------------------------------

data "archive_file" "pricing_api" {
  count       = local.pricing_enabled ? 1 : 0
  type        = "zip"
  source_file = "${path.module}/../api/dist/index.mjs"
  output_path = "${path.module}/.build/pricing-api.zip"
}

data "aws_iam_policy_document" "pricing_assume" {
  statement {
    actions = ["sts:AssumeRole"]
    principals {
      type        = "Service"
      identifiers = ["lambda.amazonaws.com"]
    }
  }
}

resource "aws_iam_role" "pricing_api" {
  count              = local.pricing_enabled ? 1 : 0
  name               = local.pricing_fn_name
  assume_role_policy = data.aws_iam_policy_document.pricing_assume.json
}

resource "aws_cloudwatch_log_group" "pricing_api" {
  count             = local.pricing_enabled ? 1 : 0
  name              = "/aws/lambda/${local.pricing_fn_name}"
  retention_in_days = 30
}

data "aws_iam_policy_document" "pricing_api" {
  count = local.pricing_enabled ? 1 : 0

  statement {
    sid       = "Logs"
    actions   = ["logs:CreateLogStream", "logs:PutLogEvents"]
    resources = ["${aws_cloudwatch_log_group.pricing_api[0].arn}:*"]
  }

  # Send only as the site's own address.
  statement {
    sid       = "SendAsSite"
    actions   = ["ses:SendEmail"]
    resources = ["*"]
    condition {
      test     = "StringEquals"
      variable = "ses:FromAddress"
      values   = [local.pricing_from]
    }
  }
}

resource "aws_iam_role_policy" "pricing_api" {
  count  = local.pricing_enabled ? 1 : 0
  name   = "pricing-api"
  role   = aws_iam_role.pricing_api[0].id
  policy = data.aws_iam_policy_document.pricing_api[0].json
}

resource "aws_lambda_function" "pricing_api" {
  count            = local.pricing_enabled ? 1 : 0
  function_name    = local.pricing_fn_name
  role             = aws_iam_role.pricing_api[0].arn
  runtime          = "nodejs22.x"
  architectures    = ["arm64"]
  handler          = "index.handler"
  filename         = data.archive_file.pricing_api[0].output_path
  source_code_hash = data.archive_file.pricing_api[0].output_base64sha256
  memory_size      = 512
  timeout          = 15

  environment {
    variables = {
      SITE_URL             = "https://${var.domain_name}"
      TURNSTILE_HOSTNAMES  = "${var.domain_name},www.${var.domain_name}"
      FROM_EMAIL           = local.pricing_from
      NOTIFY_EMAIL         = var.pricing_notify_email
      TURNSTILE_SECRET_KEY = var.turnstile_secret_key
      TOKEN_SIGNING_KEY    = random_password.pricing_token_key[0].result
    }
  }

  depends_on = [aws_cloudwatch_log_group.pricing_api, aws_iam_role_policy.pricing_api]
}

resource "aws_lambda_function_url" "pricing_api" {
  count              = local.pricing_enabled ? 1 : 0
  function_name      = aws_lambda_function.pricing_api[0].function_name
  authorization_type = "AWS_IAM"
}

# CloudFront (and only this distribution) may call the function URL. Both
# permissions are required for function URLs.
resource "aws_lambda_permission" "pricing_cloudfront_url" {
  count                  = local.pricing_enabled ? 1 : 0
  statement_id           = "AllowCloudFrontInvokeFunctionUrl"
  action                 = "lambda:InvokeFunctionUrl"
  function_name          = aws_lambda_function.pricing_api[0].function_name
  principal              = "cloudfront.amazonaws.com"
  source_arn             = aws_cloudfront_distribution.site.arn
  function_url_auth_type = "AWS_IAM"
}

resource "aws_lambda_permission" "pricing_cloudfront_invoke" {
  count         = local.pricing_enabled ? 1 : 0
  statement_id  = "AllowCloudFrontInvokeFunction"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.pricing_api[0].function_name
  principal     = "cloudfront.amazonaws.com"
  source_arn    = aws_cloudfront_distribution.site.arn
}

resource "aws_cloudfront_origin_access_control" "pricing_api" {
  count                             = local.pricing_enabled ? 1 : 0
  name                              = "${local.pricing_fn_name}-oac"
  description                       = "OAC for the pricing API function URL"
  origin_access_control_origin_type = "lambda"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}

data "aws_cloudfront_origin_request_policy" "all_viewer_except_host" {
  name = "Managed-AllViewerExceptHostHeader"
}
