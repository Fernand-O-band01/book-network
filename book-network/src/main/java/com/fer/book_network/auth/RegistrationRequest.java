package com.fer.book_network.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
public class RegistrationRequest {

    @NotEmpty(message = "It cant not be empty")
    @NotBlank(message = "Not blank spaces")
    private String firstname;
    @NotEmpty(message = "It cant not be empty")
    @NotBlank(message = "Not blank spaces")
    private String lastname;
    @Email(message = "Email bad formatted")
    @NotEmpty(message = "It cant not be empty")
    @NotBlank(message = "Not blank spaces")
    private String email;
    @NotEmpty(message = "It cant not be empty")
    @NotBlank(message = "Not blank spaces")
    @Size(min = 8, message = "8 characters minimum")
    private String password;

}
