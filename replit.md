# Aplicativo de Controle de Atividades Diárias

## Visão Geral

Aplicativo web completo para gerenciamento de tarefas diárias em português. Permite criar, editar, concluir e excluir tarefas com sistema de prioridades e filtros. Interface limpa e responsiva com design Material inspirado.

## Funcionalidades Principais

- ✅ Criar tarefas com título e prioridade (alta, média, baixa)
- ✅ Editar tarefas existentes
- ✅ Marcar tarefas como concluídas/pendentes
- ✅ Excluir tarefas
- ✅ Filtrar por status (todas/ativas/concluídas)
- ✅ Estatísticas em tempo real (total, concluídas, ativas, taxa de conclusão)
- ✅ Interface responsiva com modo claro/escuro
- ✅ Estado vazio informativo
- ✅ Notificações de feedback (toast)

## Arquitetura Técnica

### Stack Frontend
- **Framework**: React 18 com TypeScript
- **Roteamento**: Wouter
- **State Management**: TanStack Query v5 para dados do servidor
- **UI**: Shadcn/ui + Radix UI + Tailwind CSS
- **Formulários**: React Hook Form + Zod validation
- **Build**: Vite

### Stack Backend
- **Framework**: Express.js
- **Validação**: Zod schemas
- **Storage**: In-memory (MemStorage) - pronto para PostgreSQL
- **API**: RESTful com validação de tipos

### Estrutura de Dados

**Task Schema** (shared/schema.ts):
```typescript
{
  id: string (UUID)
  title: string
  completed: boolean
  priority: "high" | "medium" | "low"
}
```

### Endpoints da API

- `GET /api/tasks` - Lista todas as tarefas
- `GET /api/tasks/:id` - Busca uma tarefa específica
- `POST /api/tasks` - Cria nova tarefa
  - Body: `{ title: string, priority: string, completed: boolean }`
- `PUT /api/tasks/:id` - Atualiza tarefa (suporta updates parciais)
  - Body: `{ title?: string, priority?: string, completed?: boolean }`
- `DELETE /api/tasks/:id` - Remove uma tarefa

## Componentes React

### Componentes Principais
- **Home** (`pages/Home.tsx`) - Página principal com integração completa
- **Header** - Barra superior com botão de adicionar e alternador de tema
- **TaskList** - Lista de tarefas com interações
- **TaskForm** - Formulário reutilizável para criar/editar
- **FilterTabs** - Abas de filtro com contadores
- **StatsCard** - Cards de estatísticas
- **EmptyState** - Estado vazio quando não há tarefas

### Padrões de Design
- Componentes reutilizáveis e composíveis
- Props tipadas com TypeScript
- Data-testid em elementos interativos
- Elevação visual em hover (hover-elevate)
- Feedback visual imediato nas interações

## Estado e Sincronização

### TanStack Query
- Query key: `["/api/tasks"]`
- Invalidação automática após mutations
- Loading states e error handling
- Toast notifications para feedback do usuário

### Mutations
- `createTaskMutation` - Adicionar tarefa
- `updateTaskMutation` - Atualizar/toggle tarefa
- `deleteTaskMutation` - Remover tarefa

## Sistema de Storage

### Interface IStorage (server/storage.ts)
```typescript
interface IStorage {
  getTasks(): Promise<Task[]>
  getTask(id: string): Promise<Task | undefined>
  createTask(task: InsertTask): Promise<Task>
  updateTask(id: string, task: Partial<InsertTask>): Promise<Task | undefined>
  deleteTask(id: string): Promise<boolean>
}
```

### Implementação Atual
- **MemStorage**: Armazenamento em memória usando Map
- Dados perdidos ao reiniciar o servidor
- Ideal para desenvolvimento e testes

### Migração para PostgreSQL
O código está preparado para migração:
1. Schema já definido com Drizzle ORM
2. Interface IStorage abstrai implementação
3. Basta implementar DbStorage usando o schema existente

## Design System

### Cores e Tema
- Sistema de cores baseado em HSL para dark mode
- Tokens semânticos (primary, secondary, destructive)
- Badges coloridos por prioridade:
  - Alta: Vermelho (destructive)
  - Média: Amarelo
  - Baixa: Azul (primary)

### Espaçamento e Layout
- Container máximo: 4xl (896px)
- Padding responsivo: px-4 md:px-6
- Grid de stats: 1-2-4 colunas (mobile-tablet-desktop)
- Gap consistente: 2-4 unidades

### Tipografia
- Font: Inter (Google Fonts)
- Hierarquia clara com tamanhos bem definidos
- Text color em 3 níveis (default, muted, tertiary)

## Experiência do Usuário

### Estados Interativos
- Hover states com elevação sutil
- Loading states durante operações
- Estados vazios informativos
- Feedback imediato via toast

### Responsividade
- Mobile-first design
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Botões e textos adaptáveis
- Grid fluido de estatísticas

### Acessibilidade
- Labels em todos os inputs
- Estrutura semântica HTML
- Contraste adequado de cores
- Keyboard navigation
- Data-testid para testes automatizados

## Testes

### End-to-End (Playwright)
Testes completos validados:
- ✅ Criação de tarefas
- ✅ Edição de tarefas
- ✅ Toggle de conclusão
- ✅ Exclusão de tarefas
- ✅ Filtros funcionando
- ✅ Atualização de estatísticas
- ✅ Estados vazios
- ✅ Dialogs e formulários

## Como Executar

```bash
npm run dev
```

O servidor estará disponível em `http://localhost:5000`

## Próximos Passos Sugeridos

### Funcionalidades
- [ ] Adicionar datas de vencimento
- [ ] Sistema de categorias/tags
- [ ] Busca por texto
- [ ] Drag & drop para reordenar
- [ ] Arquivar tarefas antigas

### Persistência
- [ ] Migrar para PostgreSQL
- [ ] Implementar migrations com Drizzle
- [ ] Sistema de autenticação (multi-usuário)
- [ ] Backup automático

### Melhorias UX
- [ ] Animações de transição
- [ ] Atalhos de teclado
- [ ] Dark mode persistente
- [ ] Export/import de tarefas

## Estrutura de Arquivos

```
├── client/
│   ├── src/
│   │   ├── components/      # Componentes React reutilizáveis
│   │   ├── pages/          # Páginas da aplicação
│   │   ├── lib/            # Query client e utilitários
│   │   └── hooks/          # Custom hooks
├── server/
│   ├── routes.ts           # Rotas da API
│   ├── storage.ts          # Interface e implementação storage
│   └── index.ts            # Servidor Express
├── shared/
│   └── schema.ts           # Schemas Zod e tipos TypeScript
└── replit.md               # Esta documentação
```

## Notas de Desenvolvimento

- Interface já preparada para múltiplos storages
- Validação consistente entre client e server via Zod
- Updates parciais suportados (updateTaskSchema)
- Cache invalidation automática via React Query
- Componentes com exemplos para documentação
