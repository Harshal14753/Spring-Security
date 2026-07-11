package com.springsecruitystateful.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import com.springsecruitystateful.dto.UserRequest;
import com.springsecruitystateful.service.UserService;

import lombok.RequiredArgsConstructor;

@Controller
@RequiredArgsConstructor
public class LoginController {

    private final UserService userService;

    @GetMapping("/")
    public String home() {
        return "home";
    }

    @GetMapping("/login")
    public String login() {
        return "login";
    }

    @GetMapping("/register")
    public String register() {
        return "register";
    }

    @PostMapping("/register")
    public String register(@ModelAttribute UserRequest request, RedirectAttributes redirectAttributes) {
        if (request.getPassword() == null || request.getPassword().isBlank()) {
            redirectAttributes.addFlashAttribute("error", "Password is required.");
            return "redirect:/register";
        }

        if (request.getConfirmPassword() != null && !request.getPassword().equals(request.getConfirmPassword())) {
            redirectAttributes.addFlashAttribute("error", "Password and confirm password do not match.");
            return "redirect:/register";
        }

        try {
            userService.register(request);
            redirectAttributes.addFlashAttribute("success", "User registered successfully! Please log in.");
            return "redirect:/login";
        } catch (RuntimeException exception) {
            redirectAttributes.addFlashAttribute("error", exception.getMessage());
            return "redirect:/register";
        }
    }

}
