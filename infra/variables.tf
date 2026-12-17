variable "domain_name" {
  description = "Apex domain name (e.g. davidansa.com). Used for ACM cert, R53 records, CloudFront aliases."
  type        = string
  default     = "davidansa.com"
}

variable "aws_region" {
  description = "AWS region for the site + logs S3 buckets and IAM resources. CloudFront/ACM/WAF are pinned to us-east-1 regardless."
  type        = string
  default     = "eu-west-2"
}

variable "github_repo" {
  description = "GitHub repo (owner/name) allowed to assume the deploy role via OIDC."
  type        = string
  default     = "ansaldn/portfolioWebsite"
}

variable "github_branch" {
  description = "Branch on the repo that is allowed to deploy."
  type        = string
  default     = "main"
}

variable "rate_limit_per_5min" {
  description = "WAF rate-based rule threshold per IP per 5 minutes."
  type        = number
  default     = 2000
}

variable "enable_pricing_api" {
  description = "Create the pricing-guide API (Lambda + SES) and route /api/* to it. See README, 'Pricing guide'."
  type        = bool
  default     = false
}

variable "pricing_notify_email" {
  description = "Where lead notifications go when someone downloads the pricing guide. Also the Reply-To on the visitor's email."
  type        = string
  default     = ""
}

variable "pricing_sender_local_part" {
  description = "Local part of the sending address, e.g. 'pricing' for pricing@<domain_name>."
  type        = string
  default     = "pricing"
}

variable "turnstile_secret_key" {
  description = "Cloudflare Turnstile SECRET key, used server-side to verify the human check. Set in terraform.tfvars (gitignored), never commit."
  type        = string
  default     = ""
  sensitive   = true
}

variable "api_rate_limit_per_5min" {
  description = "WAF rate limit per IP for /api/* requests, per 5 minutes (minimum 10)."
  type        = number
  default     = 20
}
