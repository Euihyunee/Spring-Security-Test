package com.euihyunee.securitytest.controller;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/test")
public class TestController {

    @GetMapping("/president")
    @PreAuthorize("hasRole('PRESIDENT')")
    public String presidentAccess() {
        return "success";
    }

    @GetMapping("/manager")
    @PreAuthorize("hasRole('MANAGER')")
    public String managerAccess() {
        return "success";
    }

    @GetMapping("/user")
    @PreAuthorize("hasRole('USER')")
    public String userAccess() {
        return "success";
    }

    @GetMapping("/special")
    @PreAuthorize("hasAuthority('ROLE_ACT_SPECIAL_TASK')")
    public String specialAccess() {
        return "success";
    }
}
