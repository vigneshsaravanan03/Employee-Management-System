package com.example.demo.exception;

import java.util.HashMap;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;

@RestControllerAdvice
public class GlobalExceptionHandler {

	@ResponseStatus(HttpStatus.BAD_REQUEST)
	@ExceptionHandler(ResourceNotFoundException.class)
	public HashMap<String,String> handleException(ResourceNotFoundException ex)
	{
		HashMap<String,String> errorList = new HashMap<>();
		errorList.put("errorMessage", ex.getMessage());//Student studentId 5 not found 
		return errorList;
	}
	
	  @ResponseStatus(HttpStatus.BAD_REQUEST)
	  
	  @ExceptionHandler(MethodArgumentNotValidException.class) 
	  public HashMap<String,String> handleException1(MethodArgumentNotValidException ex) {
		  HashMap<String,String> errorList = new HashMap<>();
		  List<FieldError> errors=ex.getBindingResult().getFieldErrors();
		 for(FieldError error: errors)
		 {
			 errorList.put(error.getField(), error.getDefaultMessage());
		 }
		  
		  return errorList;
		  }
	 }

