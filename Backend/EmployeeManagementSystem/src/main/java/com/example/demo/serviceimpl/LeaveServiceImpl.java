package com.example.demo.serviceimpl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.model.Employee;
import com.example.demo.model.Leave;
import com.example.demo.repository.LeaveRepository;
import com.example.demo.service.LeaveService;

@Service
public class LeaveServiceImpl implements LeaveService{
	@Autowired
    private LeaveRepository leaveRepo;

    @Override
    public Leave applyLeave(Leave leave, int empId) {
        Employee emp = new Employee();
        emp.setEmpId(empId);
        leave.setEmployee(emp);
        leave.setStatus("PENDING");
        return leaveRepo.save(leave);
    }

    @Override
    public List<Leave> getAllPendingLeaves() {
        return leaveRepo.findByStatus("PENDING");
    }

    @Override
    public Leave approveLeave(Long leaveId) {
        Leave leave = leaveRepo.findById(leaveId).orElseThrow();
        leave.setStatus("APPROVED");
        return leaveRepo.save(leave);
    }

    @Override
    public Leave rejectLeave(Long leaveId) {
        Leave leave = leaveRepo.findById(leaveId).orElseThrow();
        leave.setStatus("REJECTED");
        return leaveRepo.save(leave);
    }
	

}
