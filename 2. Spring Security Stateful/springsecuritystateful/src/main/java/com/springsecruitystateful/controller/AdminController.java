package com.springsecruitystateful.controller;

import java.security.Principal;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;

import com.springsecruitystateful.service.UserService;

import lombok.RequiredArgsConstructor;

@Controller
@RequiredArgsConstructor
@RequestMapping("/admin")
public class AdminController {

    private final UserService userService;

    @GetMapping("/dashboard")
    public String dashboard(Principal principal, Model model){
         model.addAttribute("username", principal.getName());
        return "admin_dashboard";
    }

    @GetMapping("/manage-users")
    public String manageUsers(Model model) {

        model.addAttribute("users", userService.getAllUsers());

        return "manage_users";
    }

    @GetMapping("/delete-user/{id}")
    public String deleteUser(@PathVariable int id) {

        userService.deleteUser(id);

        return "redirect:/admin/manage-users";
    }

}
