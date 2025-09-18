'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  ActionIcon,
  Badge,
  Button,
  Card,
  Checkbox,
  Flex,
  Group,
  SegmentedControl,
  Stack,
  Text,
  TextInput,
  Title,
  rem,
} from '@mantine/core';
import { useMantineColorScheme } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconCheck, IconMoon, IconSun, IconTrash } from '@tabler/icons-react';

type TodoItem = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
};

type Filter = 'all' | 'active' | 'completed';

const STORAGE_KEY = 'mantine-todo-items';

function useLocalStorageTodos() {
  const [todos, setTodos] = useState<TodoItem[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setTodos(JSON.parse(raw));
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      // ignore
    }
  }, [todos]);

  return { todos, setTodos } as const;
}

export default function HomePage() {
  const { todos, setTodos } = useLocalStorageTodos();
  const [title, setTitle] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const { colorScheme, toggleColorScheme } = useMantineColorScheme();

  const filtered = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter((t: TodoItem) => !t.completed);
      case 'completed':
        return todos.filter((t: TodoItem) => t.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  function addTodo() {
    const value = title.trim();
    if (!value) return;
    const next: TodoItem = {
      id: crypto.randomUUID(),
      title: value,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos([next, ...todos]);
    setTitle('');
    notifications.show({
      color: 'green',
      title: 'Добавлено',
      message: 'Задача создана',
      icon: <IconCheck size={16} />,
    });
  }

  function toggleTodo(id: string) {
    setTodos((prev: TodoItem[]) =>
      prev.map((t: TodoItem) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  function removeTodo(id: string) {
    setTodos((prev: TodoItem[]) => prev.filter((t: TodoItem) => t.id !== id));
  }

  function clearCompleted() {
    setTodos((prev: TodoItem[]) => prev.filter((t: TodoItem) => !t.completed));
  }

  return (
    <Flex direction="column" align="center" p={rem(24)}>
      <Card withBorder maw={720} w="100%" radius="md" shadow="sm">
        <Group justify="space-between" mb="md">
          <Title order={2}>Список задач</Title>
          <Group gap="xs">
            <ActionIcon variant="default" aria-label="Переключить тему" onClick={() => toggleColorScheme()}>
              {colorScheme === 'light' ? <IconMoon size={18} /> : <IconSun size={18} />}
            </ActionIcon>
          </Group>
        </Group>

        <Stack>
          <Group align="flex-end">
            <TextInput
              label="Новая задача"
              placeholder="Что нужно сделать?"
              value={title}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.currentTarget.value)}
              onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                if (e.key === 'Enter') addTodo();
              }}
              flex={1}
            />
            <Button onClick={addTodo}>Добавить</Button>
          </Group>

          <Group justify="space-between">
            <SegmentedControl
              value={filter}
              onChange={(value: string) => setFilter(value as Filter)}
              data={[
                { label: 'Все', value: 'all' },
                { label: 'Активные', value: 'active' },
                { label: 'Выполненные', value: 'completed' },
              ]}
            />
            <Button variant="light" color="red" onClick={clearCompleted}>
              Очистить выполненные
            </Button>
          </Group>

          <Stack gap="xs">
            {filtered.length === 0 && (
              <Text c="dimmed">Нет задач</Text>
            )}
            {filtered.map((todo: TodoItem) => (
              <Card key={todo.id} withBorder radius="sm">
                <Group justify="space-between">
                  <Group>
                    <Checkbox
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                      aria-label="Отметить выполненной"
                    />
                    <Text td={todo.completed ? 'line-through' : undefined}>{todo.title}</Text>
                  </Group>
                  <Group>
                    <Badge variant={todo.completed ? 'filled' : 'light'} color={todo.completed ? 'green' : 'gray'}>
                      {todo.completed ? 'Готово' : 'В процессе'}
                    </Badge>
                    <ActionIcon color="red" variant="subtle" onClick={() => removeTodo(todo.id)} aria-label="Удалить">
                      <IconTrash size={16} />
                    </ActionIcon>
                  </Group>
                </Group>
              </Card>
            ))}
          </Stack>
        </Stack>
      </Card>
    </Flex>
  );
}

