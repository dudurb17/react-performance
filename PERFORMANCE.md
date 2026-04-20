# React.memo

Evita re-renderizações desnecessárias. Memoriza o componente e só renderiza novamente se as props mudarem.

**Quando usar:**

1. **Componente puro:** Recebe props e retorna sempre o mesmo resultado para as mesmas props, sem efeitos colaterais.
2. **Re-renderiza frequentemente:** O componente pai atualiza muito, forçando re-renders no filho mesmo sem mudança nas props.
3. **Props estáveis:** As props recebidas raramente mudam entre renders.
4. **Componente médio/grande:** O custo de re-renderizar é alto o suficiente para justificar a memorização.

**Quando NÃO usar:**

- Componentes pequenos e simples (o custo da comparação pode ser maior que o do render).
- Props que mudam a cada render (objetos/funções criados inline).


# useMemo

Memoriza o **resultado** de um cálculo. Só recalcula quando as dependências mudam.

**Quando usar:**

1. **Cálculos pesados:** filtros, ordenações ou transformações em listas grandes.
2. **Referência estável de objetos/arrays:** evitar que um novo objeto seja criado a cada render, quebrando o `React.memo` dos filhos.
3. **Valor derivado de estado:** quando o valor depende de estado/props, mas não precisa recalcular em todo render.

**Quando NÃO usar:**

- Cálculos simples (somar dois números, concatenar strings curtas).
- Valores primitivos que já são estáveis por natureza.

# useCallback

Memoriza a **referência** de uma função. Só cria uma nova função quando as dependências mudam.

**Quando usar:**

1. **Passar função como prop:** sem `useCallback`, uma nova função é criada a cada render, invalidando o `React.memo` do filho.
2. **Dependência de `useEffect`:** quando uma função está no array de dependências de um efeito e causa execuções desnecessárias.
3. **Listas com handlers:** callbacks passados para itens de listas memorizadas com `React.memo`.

**Quando NÃO usar:**

- Funções que não são passadas como prop nem usadas como dependência.
- Componentes que já re-renderizam por outros motivos (props que sempre mudam).