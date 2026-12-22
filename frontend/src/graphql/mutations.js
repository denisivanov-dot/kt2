import { gql } from "@apollo/client";

export const CREATE_TASK = gql`
  mutation CreateTask($title: String!) {
    createTask(title: $title) {
      id
      title
      description
      isCompleted
      category {
        name
        color
      }
    }
  }
`;

export const COMPLETE_TASK = gql`
  mutation CompleteTask($taskId: Int!) {
    completeTask(taskId: $taskId) {
      id
      title
      description
      isCompleted
      category {
        name
        color
      }
    }
  }
`;
