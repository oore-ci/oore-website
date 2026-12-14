.PHONY: dev preview build lint test validate
dev preview build lint:
	bun run $@
test: build
	bun run test
validate: lint test
	bun run oxfmt --check .
