package com.euihyunee.securitytest.service;

import com.euihyunee.securitytest.domain.Member;
import com.euihyunee.securitytest.domain.Role;
import com.euihyunee.securitytest.repository.MemberRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Set;

@Service
@RequiredArgsConstructor
public class MemberService {

    private final MemberRepository memberRepository;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    public Member createMember(String username, String password, Set<Role> roles) {
        if (memberRepository.findByUsername(username).isPresent()) {
            throw new RuntimeException("이미 존재하는 유저입니다.");
        }

        Member member = Member.builder()
                .username(username)
                .password(passwordEncoder.encode(password))
                .roles(roles)
                .build();

        return memberRepository.save(member);
    }
}
