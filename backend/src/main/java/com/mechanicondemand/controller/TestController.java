package com.mechanicondemand.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class TestController {
    
    @GetMapping("/test")
    public Map<String, String> test() {
        Map<String, String> response = new HashMap<>();
        response.put("message", "Mechanic On Demand API is working!");
        response.put("status", "success");
        return response;
    }
    
    @GetMapping("/auth/test")
    public Map<String, String> authTest() {
        Map<String, String> response = new HashMap<>();
        response.put("message", "Auth service is working!");
        response.put("status", "success");
        return response;
    }
}



