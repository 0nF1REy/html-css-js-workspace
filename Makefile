.DEFAULT_GOAL := help

.PHONY: help add status sync contexto send git-context

help: ## Mostra os comandos disponíveis
	@echo "Comandos disponíveis:"
	@grep -E '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) | \
	awk 'BEGIN {FS = ":.*?## "}; {printf "  %-10s %s\n", $$1, $$2}'
	@echo ""

add: ## Adiciona todas as mudanças ao stage
	@git add .
	@echo "▐▓▒░ Todas as mudanças do repositório foram adicionadas ao stage."

status: ## Mostra o status atual do repositório
	@echo "▐▓▒░ Status atual do repositório:"
	@git status

sync: ## Sincroniza o repositório
	@echo "Buscando atualizações remotas (Pull)..."
	@git pull --rebase --autostash origin main
	@echo "Enviando atualizações locais (Push)..."
	@git push origin main
	@echo "Sincronização completa!"
	@echo ""
	@echo "▐▓▒░ Status atual do repositório:"
	@git status

contexto: ## Gera o contexto do repositório ou de um projeto específico
	@echo "Limpando arquivo antigo..."
	@rm -f contexto.txt
	@echo "Gerando novo contexto..."
	@if [ -n "$(PROJECT)" ]; then \
		npx --yes repomix "projects/$(PROJECT)" --output contexto.txt; \
	else \
		npx --yes repomix --output contexto.txt; \
	fi
	@echo "Pronto!"

send: contexto ## Copia o contexto para o clipboard
	@echo "Copiando para o clipboard..."
	@cat contexto.txt | xclip -selection clipboard
	@echo "Copiado! Agora é só colar."

git-context: ## Gera contexto Git + Prompt AI para o clipboard
	@echo "### AI INSTRUCTIONS ###" > context.tmp
	@cat docs/ai/commit-prompt.txt >> context.tmp
	@echo "\n### GIT STATUS ###" >> context.tmp
	@git status --porcelain=1 -b >> context.tmp
	@echo "\n### GIT NAME-STATUS ###" >> context.tmp
	@git diff --cached --name-status >> context.tmp
	@echo "\n### GIT STAT ###" >> context.tmp
	@git diff --cached --stat >> context.tmp
	@echo "\n### GIT DIFF ###" >> context.tmp
	@git diff --cached >> context.tmp
	@echo "\n### GIT LOG ###" >> context.tmp
	@git log --oneline -n 20 >> context.tmp
	@cat context.tmp | xclip -selection clipboard
	@rm context.tmp
	@echo "▐▓▒░ Contexto e Instruções copiados com sucesso!"
