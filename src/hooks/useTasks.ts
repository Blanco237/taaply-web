"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/query/keys";
import * as taskService from "@/services/tasks";
import {
  Task,
  TaskFilters,
  CreateTaskDTO,
  UpdateTaskDTO,
  Status,
} from "@/types";
import dayjs from "dayjs";
import { PaginatedResponse } from "@/services/api";
import { message } from "antd";

export function useTasks(filters?: TaskFilters) {
  return useQuery({
    queryKey: queryKeys.tasks.list(filters),
    queryFn: () => taskService.getTasks(filters),
  });
}

export function useTask(id: string) {
  return useQuery({
    queryKey: queryKeys.tasks.detail(id),
    queryFn: () => taskService.getTask(id),
    enabled: !!id,
  });
}

export function useCreateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateTaskDTO) => taskService.createTask(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.tasks.lists() });
    },
  });
}

export function useUpdateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateTaskDTO }) =>
      taskService.updateTask(id, data),
    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.tasks.lists() });

      const previousTasks = queryClient.getQueriesData({
        queryKey: queryKeys.tasks.lists(),
      });

      queryClient.setQueriesData(
        { queryKey: queryKeys.tasks.lists() },
        (old: Task[] | undefined) => {
          if (!old) return old;
          return old.map((task) =>
            task.id === id
              ? { ...task, ...data, updatedAt: new Date().toISOString() }
              : task
          );
        }
      );

      return { previousTasks };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousTasks) {
        context.previousTasks.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.tasks.lists() });
    },
  });
}

export function useUpdateTaskStatus() {
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: Status }) =>
      taskService.updateTask(id, { status }),
    onMutate: async ({ id, status }, context) => {
      const queryClient = context.client;
      await queryClient.cancelQueries({ queryKey: queryKeys.tasks.lists() });

      const previousTasks = queryClient.getQueriesData({
        queryKey: queryKeys.tasks.lists(),
      });

      queryClient.setQueriesData(
        { queryKey: queryKeys.tasks.lists() },
        (old: PaginatedResponse<Task> | undefined) => {
          if (!old) return old;
          return {
            ...old,
            content: old.content.map((task) =>
              task.id === id
                ? { ...task, status, updatedAt: dayjs().format() }
                : task
            ),
          };
        }
      );

      return { previousTasks };
    },
    onError: (_err, _variables, ctx, context) => {
      message.error("Error updating task status");
      if (ctx?.previousTasks) {
        ctx.previousTasks.forEach(([queryKey, data]) => {
          context.client.setQueryData(queryKey, data);
        });
      }
    },
    onSettled: (_, __, ___, ____, context) => {
      context.client.invalidateQueries({ queryKey: queryKeys.tasks.lists() });
    },
  });
}

export function useDeleteTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => taskService.deleteTask(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.tasks.lists() });

      const previousTasks = queryClient.getQueriesData({
        queryKey: queryKeys.tasks.lists(),
      });

      queryClient.setQueriesData(
        { queryKey: queryKeys.tasks.lists() },
        (old: Task[] | undefined) => {
          if (!old) return old;
          return old.filter((task) => task.id !== id);
        }
      );

      return { previousTasks };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousTasks) {
        context.previousTasks.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.tasks.lists() });
    },
  });
}
