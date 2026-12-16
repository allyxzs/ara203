.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara203 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara203 demo

grafico:
	./bin/ara203 grafico assets/grafico.svg

serve:
	./bin/ara203 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara203 grafico /tmp/ara203-grafico-check.svg
	diff assets/grafico.svg /tmp/ara203-grafico-check.svg
	./bin/ara203 demo > /dev/null
	./bin/ara203 analisar exemplo/email.json > /dev/null

clean:
	rm -rf node_modules dist
