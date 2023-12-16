
git_commit_hash := $(shell git rev-parse --short HEAD)
git_changes := $(shell git status --porcelain)
timestamp := $(shell date '+%s')

.PHONY: publish-image
publish-image:
ifeq ($(git_changes),)
	TAG=$(git_commit_hash) docker buildx bake
else
	TAG=$(timestamp) docker buildx bake
endif
