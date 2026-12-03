import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import Todo from './Todo'

afterEach(() => {
  cleanup()
})

describe('Todo component', () => {
  it('renders a not done todo', () => {
    const todo = { text: 'Test todo item', done: false }
    render(
      <Todo
        todo={todo}
        onClickDelete={() => vi.fn()}
        onClickComplete={() => vi.fn()}
      />
    )

    expect(screen.getByText('Test todo item')).toBeDefined()
    expect(screen.getByText('This todo is not done')).toBeDefined()
    expect(screen.getByText('Set as done')).toBeDefined()
  })

  it('renders a done todo', () => {
    const todo = { text: 'Completed todo item', done: true }
    render(
      <Todo
        todo={todo}
        onClickDelete={() => vi.fn()}
        onClickComplete={() => vi.fn()}
      />
    )

    expect(screen.getByText('Completed todo item')).toBeDefined()
    expect(screen.getByText('This todo is done')).toBeDefined()
  })
})
