package com.auth.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {
    
    @Autowired
    private JavaMailSender emailSender;
    
    @Value("${app.frontend.url}")
    private String frontendUrl;
    
    public void sendVerificationEmail(String to, String token) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom("noreply@auth-system.com");
            message.setTo(to);
            message.setSubject("Email Verification - Auth System");
            message.setText("Please click the following link to verify your email address:\n\n" +
                          frontendUrl + "/verify-email?token=" + token + "\n\n" +
                          "This link will expire in 24 hours.\n\n" +
                          "If you did not create an account, please ignore this email.");
            
            emailSender.send(message);
        } catch (MailException e) {
            throw new RuntimeException("Failed to send email", e);
        }
    }
    
    public void sendPasswordResetEmail(String to, String token) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom("noreply@auth-system.com");
            message.setTo(to);
            message.setSubject("Password Reset - Auth System");
            message.setText("Please click the following link to reset your password:\n\n" +
                          frontendUrl + "/reset-password?token=" + token + "\n\n" +
                          "This link will expire in 24 hours.\n\n" +
                          "If you did not request a password reset, please ignore this email.");
            
            emailSender.send(message);
        } catch (MailException e) {
            throw new RuntimeException("Failed to send email", e);
        }
    }
}