package com.faithspark.dto.request;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UpdateProfileRequest {

    @Size(max = 100, message = "First name must be less than 100 characters")
    private String firstName;

    @Min(value = 18, message = "Must be at least 18 years old")
    @Max(value = 100, message = "Age must be less than 100")
    private Integer age;

    @Size(max = 100, message = "City must be less than 100 characters")
    private String locationCity;

    @Size(max = 100, message = "State must be less than 100 characters")
    private String locationState;

    @Size(max = 100, message = "Denomination must be less than 100 characters")
    private String denomination;

    private String churchInvolvement;

    @Size(max = 500, message = "Faith bio must be less than 500 characters")
    private String faithBio;

    @Size(max = 500, message = "Bio must be less than 500 characters")
    private String bio;

    private String relationshipIntention;

    @Size(max = 100, message = "Ideal first date must be less than 100 characters")
    private String idealFirstDate;
}
