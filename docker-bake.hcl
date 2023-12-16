
variable "TAG" {
  default = "latest"
}

group "default" {
  targets = ["minting_web"]
}

target "minting_web" {
  dockerfile = "Dockerfile"
  context = "."
  platforms = ["linux/amd64", "linux/arm64"]
  tags = ["184690764797.dkr.ecr.ap-southeast-1.amazonaws.com/uat-metha-web:${TAG}-uat"]
  output = ["type=registry"]
}
