package com.app.service;

import com.app.model.Todo;
import com.app.repository.TodoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class TodoService {
    
    private final TodoRepository todoRepository;
    
    public List<Todo> getAllTodos() {
        return todoRepository.findAllByOrderByCreatedAtDesc();
    }
    
    public Todo getTodoById(String id) {
        return todoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Todo not found with id: " + id));
    }
    
    public Todo createTodo(Todo todo) {
        if (todo.getId() == null) {
            todo.setId(UUID.randomUUID().toString());
        }
        todo.setCompleted(false);
        todo.setCreatedAt(LocalDateTime.now());
        todo.setUpdatedAt(LocalDateTime.now());
        return todoRepository.save(todo);
    }
    
    public Todo updateTodo(String id, Todo todoDetails) {
        Todo todo = getTodoById(id);
        if (todoDetails.getTitle() != null) {
            todo.setTitle(todoDetails.getTitle());
        }
        if (todoDetails.getDescription() != null) {
            todo.setDescription(todoDetails.getDescription());
        }
        if (todoDetails.getCompleted() != null) {
            todo.setCompleted(todoDetails.getCompleted());
        }
        todo.setUpdatedAt(LocalDateTime.now());
        return todoRepository.save(todo);
    }
    
    public Todo toggleTodoComplete(String id) {
        Todo todo = getTodoById(id);
        todo.setCompleted(!todo.getCompleted());
        todo.setUpdatedAt(LocalDateTime.now());
        return todoRepository.save(todo);
    }
    
    public void deleteTodo(String id) {
        Todo todo = getTodoById(id);
        todoRepository.delete(todo);
    }
}
