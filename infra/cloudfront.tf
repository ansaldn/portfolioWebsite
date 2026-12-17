###############################################################################
# Origin Access Control — modern replacement for OAI. Lets CloudFront sign
# requests to S3 with SigV4 so the bucket can stay fully private.
###############################################################################

resource "aws_cloudfront_origin_access_control" "site" {
  name                              = "${replace(var.domain_name, ".", "-")}-oac"
  description                       = "OAC for ${var.domain_name} site bucket"
  origin_access_control_origin_type = "s3"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}

###############################################################################
# Response Headers Policy — the security headers contract.
# CSP, HSTS, frame-ancestors, etc. served as real HTTP headers, not <meta>.
###############################################################################

resource "aws_cloudfront_response_headers_policy" "security" {
  name    = "${replace(var.domain_name, ".", "-")}-security-headers"
  comment = "Security headers for ${var.domain_name}"

  security_headers_config {
    strict_transport_security {
      access_control_max_age_sec = 31536000
      include_subdomains         = true
      preload                    = true
      override                   = true
    }
    content_type_options {
      override = true
    }
    frame_options {
      frame_option = "DENY"
      override     = true
    }
    referrer_policy {
      referrer_policy = "strict-origin-when-cross-origin"
      override        = true
    }
    xss_protection {
      mode_block = true
      protection = true
      override   = true
    }
    # NOTE: keep this in sync with the <meta> CSP fallback in index.html.
    # The sha256 hash whitelists the inline no-flash theme bootstrap script;
    # if you edit that script, recompute the hash:
    #   printf '%s' '<script-contents>' | openssl dgst -sha256 -binary | openssl base64
    content_security_policy {
      content_security_policy = join(" ", [
        "default-src 'self';",
        "script-src 'self' 'sha256-i2KTYU65BrnzqYQiYYUtbZOaxO/X1rr5It0YQbaGEJI=' https://challenges.cloudflare.com;",
        "style-src 'self' 'unsafe-inline';",
        "font-src 'self' data:;",
        "img-src 'self' data:;",
        "connect-src 'self' https://formspree.io https://challenges.cloudflare.com;",
        "frame-src https://challenges.cloudflare.com https://calendar.google.com;",
        "form-action 'self' https://formspree.io;",
        "frame-ancestors 'none';",
        "base-uri 'self';",
        "object-src 'none';",
        "upgrade-insecure-requests;",
      ])
      override = true
    }
  }

  custom_headers_config {
    items {
      header   = "Permissions-Policy"
      value    = "camera=(), microphone=(), geolocation=(), payment=(), usb=()"
      override = true
    }
    items {
      header   = "Cross-Origin-Opener-Policy"
      value    = "same-origin"
      override = true
    }
    items {
      header   = "Cross-Origin-Resource-Policy"
      value    = "same-origin"
      override = true
    }
  }
}

###############################################################################
# Cache policies — two flavours:
#   - long_cache:  /assets/* (immutable, hashed filenames)
#   - no_cache:    index.html (always fresh entry point)
###############################################################################

data "aws_cloudfront_cache_policy" "caching_optimized" {
  name = "Managed-CachingOptimized"
}

data "aws_cloudfront_cache_policy" "caching_disabled" {
  name = "Managed-CachingDisabled"
}

data "aws_cloudfront_origin_request_policy" "cors_s3" {
  name = "Managed-CORS-S3Origin"
}

###############################################################################
# Distribution
###############################################################################

resource "aws_cloudfront_distribution" "site" {
  enabled             = true
  is_ipv6_enabled     = true
  comment             = "${var.domain_name} portfolio site"
  default_root_object = "index.html"
  http_version        = "http2and3"
  price_class         = "PriceClass_100" # US, Canada, Europe — cheapest tier that covers commercial / gov targets
  web_acl_id          = aws_wafv2_web_acl.site.arn

  aliases = [var.domain_name, "www.${var.domain_name}"]

  origin {
    domain_name              = aws_s3_bucket.site.bucket_regional_domain_name
    origin_id                = "s3-site-origin"
    origin_access_control_id = aws_cloudfront_origin_access_control.site.id
  }

  # Pricing-guide API (pricing_api.tf), only when enabled.
  dynamic "origin" {
    for_each = local.pricing_enabled ? [1] : []
    content {
      domain_name              = trimsuffix(trimprefix(aws_lambda_function_url.pricing_api[0].function_url, "https://"), "/")
      origin_id                = "pricing-api-origin"
      origin_access_control_id = aws_cloudfront_origin_access_control.pricing_api[0].id
      custom_origin_config {
        http_port              = 80
        https_port             = 443
        origin_protocol_policy = "https-only"
        origin_ssl_protocols   = ["TLSv1.2"]
      }
    }
  }

  dynamic "ordered_cache_behavior" {
    for_each = local.pricing_enabled ? [1] : []
    content {
      path_pattern               = "/api/*"
      target_origin_id           = "pricing-api-origin"
      viewer_protocol_policy     = "https-only"
      allowed_methods            = ["DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT"]
      cached_methods             = ["GET", "HEAD"]
      compress                   = true
      cache_policy_id            = data.aws_cloudfront_cache_policy.caching_disabled.id
      origin_request_policy_id   = data.aws_cloudfront_origin_request_policy.all_viewer_except_host.id
      response_headers_policy_id = aws_cloudfront_response_headers_policy.security.id
    }
  }

  default_cache_behavior {
    target_origin_id           = "s3-site-origin"
    viewer_protocol_policy     = "redirect-to-https"
    allowed_methods            = ["GET", "HEAD"]
    cached_methods             = ["GET", "HEAD"]
    compress                   = true
    cache_policy_id            = data.aws_cloudfront_cache_policy.caching_optimized.id
    origin_request_policy_id   = data.aws_cloudfront_origin_request_policy.cors_s3.id
    response_headers_policy_id = aws_cloudfront_response_headers_policy.security.id
  }

  # index.html — never cache at the edge for long; we want React Router to
  # always boot from the freshest entry point.
  ordered_cache_behavior {
    path_pattern               = "/index.html"
    target_origin_id           = "s3-site-origin"
    viewer_protocol_policy     = "redirect-to-https"
    allowed_methods            = ["GET", "HEAD"]
    cached_methods             = ["GET", "HEAD"]
    compress                   = true
    cache_policy_id            = data.aws_cloudfront_cache_policy.caching_disabled.id
    response_headers_policy_id = aws_cloudfront_response_headers_policy.security.id
  }

  # Every page is a real object in S3 (the build prerenders them and the
  # deploy workflow uploads e.g. /clients as text/html), so a missing object
  # really is a missing page. The private bucket answers 403 for missing
  # keys; serve the prerendered 404 page with a true 404 status for both.
  # Note: this applies to /api/* too, so the API never returns 403 or 404.
  custom_error_response {
    error_code            = 403
    response_code         = 404
    response_page_path    = "/404.html"
    error_caching_min_ttl = 10
  }
  custom_error_response {
    error_code            = 404
    response_code         = 404
    response_page_path    = "/404.html"
    error_caching_min_ttl = 10
  }

  viewer_certificate {
    acm_certificate_arn      = aws_acm_certificate_validation.site.certificate_arn
    ssl_support_method       = "sni-only"
    minimum_protocol_version = "TLSv1.2_2021"
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  logging_config {
    bucket          = aws_s3_bucket.logs.bucket_domain_name
    include_cookies = false
    prefix          = "cloudfront/"
  }
}
