# Design Guidelines: Aplicativo de Atividades Diárias

## Design Approach
**Sistema Selecionado:** Material Design com adaptações minimalistas
**Justificativa:** Aplicativo de produtividade focado em eficiência e clareza. Material Design oferece componentes robustos para listas, checkboxes e interações rápidas, essenciais para gerenciamento de tarefas.

**Princípios:** Hierarquia clara, feedback visual imediato, organização intuitiva, velocidade de interação.

## Typography
**Fonte Principal:** Inter via Google Fonts CDN
- **Headers/Títulos:** 24px, weight 600
- **Nomes de Tarefas:** 16px, weight 400
- **Metadados (data, categoria):** 14px, weight 400
- **Botões/CTAs:** 14px, weight 500, uppercase com letter-spacing de 0.5px
- **Contadores/Status:** 12px, weight 500

## Layout System
**Spacing Primitives:** Tailwind units de 1, 2, 3, 4, 6, 8, 12 e 16
- Espaçamento interno de cards: p-4 a p-6
- Gap entre elementos de lista: gap-2 a gap-3
- Margens de seções: my-6 a my-8
- Padding de container principal: px-4 md:px-6 lg:px-8

**Grid/Container:**
- Container máximo: max-w-4xl mx-auto (aplicativo focado, não full-width)
- Layout principal: Single column stack para clareza
- Sidebar opcional: 280px fixa para filtros/categorias (lg:flex hidden md:hidden)

## Component Library

### Navigation/Header
- Header fixo com height h-16, shadow-sm
- Logo/Nome do app (esquerda)
- Search bar central (md:block hidden)
- Contador de tarefas ativas
- Menu do usuário/configurações (direita)
- Actions: Botão destaque "Nova Tarefa" com ícone +

### Task Cards/Items
**Estrutura por item:**
- Checkbox grande (24x24px) à esquerda com ícone Heroicons
- Conteúdo principal flex-1:
  - Nome da tarefa (pode ter linha através quando completa)
  - Row de metadados: prioridade badge, data/hora, categoria tag
- Actions à direita: Edit e Delete ícones (visíveis no hover desktop, sempre visíveis mobile)
- Divider sutil entre items (border-b)

**Estados:**
- Pendente: Opacidade 100%, peso normal
- Concluída: Opacidade 60%, texto com line-through, checkbox preenchido
- Alta prioridade: Border lateral 3px vermelho (border-l-4)

### Input/Forms
**Nova Tarefa (Form Inline ou Modal):**
- Input text grande (h-12) com placeholder
- Dropdown de prioridade com ícones coloridos
- Date picker compacto
- Categoria/tags selector (multi-select chips)
- Botões: Salvar (primary) + Cancelar (ghost)

### Filters/Views
**Tabs Principais (horizontal, sticky abaixo do header):**
- Todas | Ativas | Concluídas | Hoje
- Active state com border-bottom 3px
- Padding py-3

**Filtros Avançados (sidebar ou collapsible):**
- Por Prioridade (checkboxes com badges coloridos)
- Por Categoria (lista com contadores)
- Por Data (range picker)
- Botão "Limpar Filtros"

### Empty States
**Quando não há tarefas:**
- Ícone ilustrativo grande (Heroicons check-circle, 80x80px)
- Mensagem encorajadora
- CTA "Adicionar Primeira Tarefa"
- Centralized vertical e horizontalmente

### Statistics/Overview (opcional mas recomendado)
**Card de Resumo (topo da página):**
- Grid 2x2 ou 4 colunas (responsive)
- Métricas: Total Tarefas | Concluídas Hoje | Taxa de Conclusão | Streak
- Ícones + número grande + label pequena

### Priority Badges
- Alta: Badge vermelho, ícone exclamation
- Média: Badge amarelo, ícone minus-circle
- Baixa: Badge azul, ícone arrow-down
- Rounded-full, px-2 py-1, text-xs

### Actions/Buttons
**Primary CTA:** bg-blue com hover elevado, shadow-md, rounded-lg, px-6 py-3
**Secondary:** border com hover bg sutil, rounded-lg
**Icon buttons:** p-2 rounded-full com hover bg
**Ícones:** Heroicons outline (edit, trash, plus, check, filter, search)

### Loading States
- Skeleton screens para lista de tarefas (3-5 items)
- Spinner pequeno para actions individuais
- Progress bar no topo para sync/save

## Animations
**Mínimas e Funcionais:**
- Task completion: Checkbox scale + fade out da task (300ms)
- Add task: Slide in do topo (200ms ease-out)
- Delete: Fade out + collapse height (250ms)
- Hover states: Transition all 150ms ease

## Mobile Considerations
- Bottom navigation para ações principais (Home, Add, Profile)
- Swipe gestures: direita = complete, esquerda = delete
- Floating Action Button (FAB) para "Nova Tarefa" (fixed bottom-right)
- Full-screen modal para forms complexos
- Touch targets mínimos: 44x44px

## Accessibility
- Todos checkboxes com labels visíveis
- Focus states claros em todos inputs/buttons (ring-2 ring-offset-2)
- Aria-labels para ícones de ação
- Contraste adequado para badges e estados
- Keyboard navigation completa (Tab, Enter, Escape)

## Images
**Nenhuma imagem hero necessária** - aplicativo focado em produtividade e funcionalidade pura. Assets limitados a ícones e eventual ilustração SVG para empty states.