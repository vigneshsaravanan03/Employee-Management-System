package com.example.demo.model;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIdentityInfo;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.ObjectIdGenerators;

//import com.fasterxml.jackson.annotation.JsonBackReference;
//import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;

@JsonIdentityInfo(
		  generator = ObjectIdGenerators.PropertyGenerator.class,
		  property = "deptId"
		)

@Entity
@Table(name="department_table")
public class Department {
	
	@Id
	@GeneratedValue(generator="dept_seq")
	@SequenceGenerator(name="dept_seq",sequenceName="dept_seq_table",allocationSize=1,initialValue=100)
	
	@Column(name = "dept_id")
    private int deptId;

    @Column(name = "dept_name", length = 50, nullable = false, unique = true)
    private String deptName;

    @Column(name = "description", length = 200)
    private String description;
    
    @OneToMany(mappedBy = "department")
//    @JsonBackReference
    @JsonIgnore
    private List<Employee> employees;

    
	public int getDeptId() {
		return deptId;
	}

	public void setDeptId(int deptId) {
		this.deptId = deptId;
	}

	public String getDeptName() {
		return deptName;
	}

	public void setDeptName(String deptName) {
		this.deptName = deptName;
	}

	public List<Employee> getEmployees() {
		return employees;
	}

	public void setEmployees(List<Employee> employees) {
		this.employees = employees;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	@Override
	public String toString() {
		return "Department [deptId=" + deptId + ", deptName=" + deptName + ", description=" + description
				+ ", employees=" + employees + "]";
	}

	
    
}
