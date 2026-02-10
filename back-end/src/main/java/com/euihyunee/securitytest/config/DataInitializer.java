package com.euihyunee.securitytest.config;

import com.euihyunee.securitytest.domain.Role;
import com.euihyunee.securitytest.service.MemberService;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Set;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final MemberService memberService;

    @Override
    public void run(String... args) throws Exception {
        try {
            memberService.createMember("president", "1234", Set.of(Role.PRESIDENT));
            memberService.createMember("manager", "1234", Set.of(Role.MANAGER));
            memberService.createMember("user", "1234", Set.of(Role.USER));
            memberService.createMember("special", "1234", Set.of(Role.USER, Role.ACT_SPECIAL_TASK));
        } catch (Exception e) {
            // 이미 존재하면 패스
        }
    }
}
