package com.devlens.devlensai.controller;

import com.devlens.devlensai.entity.User;
import com.devlens.devlensai.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/users")
@CrossOrigin
public class UserController {

    @Autowired
    private UserRepository userRepository;

    // 🔥 THIS IS THE IMPORTANT API
    @GetMapping
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }
}