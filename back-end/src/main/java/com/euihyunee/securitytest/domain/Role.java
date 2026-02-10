package com.euihyunee.securitytest.domain;

public enum Role {
    // 계층 권한
    PRESIDENT,
    MANAGER,
    USER,

    // 활동 권한 (Activity-Based)
    ACT_SPECIAL_TASK;

    public String getAuthority() {
        return "ROLE_" + this.name();
    }
}
