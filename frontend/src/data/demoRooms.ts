import type { Participant } from '../domain/round'
import type { Room } from '../domain/rooms'

function member(id: number, name: string, vote: Participant['vote'] = null): Participant {
  return { id, name, vote, ready: vote !== null }
}

// Local prototype fixtures, not a live room service.
export const demoRooms: Room[] = [
  {
    id: 'frontend',
    phase: 'active',
    name: 'Frontend Guild',
    task: 'Реализовать авторизацию через email и пароль',
    participants: [
      member(1, 'Alice', '8'),
      member(2, 'Bob', '8'),
      member(3, 'Charlie', '5'),
      member(4, 'Diana'),
      member(5, 'Eve'),
      member(6, 'Frank'),
      member(7, 'Grace'),
    ],
  },
  {
    id: 'backend',
    phase: 'completed',
    name: 'Backend Guild',
    task: 'Добавить кеширование запросов к API',
    participants: [
      member(1, 'Artem', '5'),
      member(2, 'Luna', '3'),
      member(3, 'Max', '5'),
      member(4, 'Nova', '8'),
    ],
  },
  {
    id: 'product',
    phase: 'idle',
    name: 'Product Council',
    task: 'Подготовить новый сценарий онбординга',
    participants: [member(1, 'Robin'), member(2, 'Sofia'), member(3, 'Leo')],
  },
]
