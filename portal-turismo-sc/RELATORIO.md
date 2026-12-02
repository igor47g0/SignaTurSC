# Relatório do Projeto — Portal de Turismo de Santa Catarina (Descubra SC)

**Disciplina / Curso:** Projetos Web / Desenvolvimento de Sistemas — Senac SC  
**Autor:** [Seu Nome Completo]  
**Ano:** 2026  

---

## Respostas para entrega

### 1. Qual a função do componente Carousel no Bootstrap?
O componente **Carousel** tem a função de exibir uma apresentação rotativa (slideshow) de imagens, textos ou conteúdos em destaque dentro de um mesmo espaço da página. Ele melhora o aproveitamento visual da área principal (*hero section*) ao permitir que o usuário navegue entre múltiplos destaques — manualmente pelos controles/indicadores ou de forma automática — sem sobrecarregar o layout.

### 2. Quais vantagens os Cards oferecem para organização das informações?
Os **Cards** funcionam como contêineres flexíveis e padronizados que agrupam elementos relacionados (imagem, título, subtítulo, descrição e botão de ação) em blocos visuais independentes. Suas principais vantagens são:
- **Consistência visual:** mantêm alinhamento, espaçamento e hierarquia uniformes entre diversos itens (como os destinos turísticos);
- **Facilidade de leitura (escaneabilidade):** o usuário identifica rapidamente os dados principais de cada item;
- **Integração nativa com o Grid:** adaptam-se facilmente de 4 colunas no desktop para 2 no tablet e 1 no celular, preservando a responsividade.

### 3. Explique o funcionamento dos componentes Modal.
O **Modal** é uma janela de diálogo sobreposta ao conteúdo principal da página (com um fundo escurecido chamado *backdrop*) acionada por um gatilho, como um botão com os atributos `data-bs-toggle="modal"` e `data-bs-target="#idDoModal"` ou via JavaScript (`bootstrap.Modal`). Quando aberto, ele captura o foco do usuário para exibir informações detalhadas (como o modal **"Saiba Mais"**) ou formulários interativos (como o modal **"Solicitar Informações"**) sem precisar recarregar ou trocar de página, podendo ser fechado pelo botão de fechar, pela tecla `Esc` ou clicando fora da janela.

### 4. Qual a importância da responsividade em aplicações web modernas?
A responsividade garante que uma aplicação web se adapte automaticamente a diferentes tamanhos de tela e dispositivos (smartphones, tablets, notebooks e monitores grandes), reorganizando colunas, imagens, menus e tabelas sem perda de legibilidade ou funcionalidade. Hoje, a maior parte dos acessos à internet ocorre via dispositivos móveis; portanto, uma interface responsiva proporciona melhor experiência ao usuário, reduz a taxa de abandono e favorece o posicionamento nos mecanismos de busca (SEO).

### 5. Cite três vantagens do Bootstrap em relação ao CSS desenvolvido totalmente do zero.
1. **Produtividade e agilidade no desenvolvimento:** oferece componentes prontos e testados (Navbar, Carousel, Cards, Modals, Tabelas), reduzindo drasticamente o tempo de codificação;
2. **Sistema de Grid responsivo padronizado:** possui classes como `.container`, `.row` e `.col-*` com *breakpoints* bem definidos, evitando a criação manual de dezenas de *@media queries*;
3. **Compatibilidade entre navegadores e acessibilidade:** os componentes já vêm padronizados para funcionar de forma consistente nos principais navegadores modernos e incluem atributos de acessibilidade (`aria-*`), além de classes específicas para temas escuros como `table-dark`, `navbar-dark` e `btn-close-white` no Bootstrap 5.0.
