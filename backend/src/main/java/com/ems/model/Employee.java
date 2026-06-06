package com.ems.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

@Entity
@Table(name = "employees")
@Data
@NoArgsConstructor
public class Employee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "First name is required")
    private String firstName;

    @NotBlank(message = "Last name is required")
    private String lastName;

    @Email(message = "Valid email required")
    @Column(unique = true)
    private String email;

    @NotBlank
    private String department;

    @NotBlank
    private String designation;

    private Double salary;

    private String phone;

    private LocalDate joiningDate;

    private String status = "ACTIVE";
}
