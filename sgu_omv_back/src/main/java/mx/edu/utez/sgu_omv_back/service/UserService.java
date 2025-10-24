package mx.edu.utez.sgu_omv_back.service;

import mx.edu.utez.sgu_omv_back.model.User;
import mx.edu.utez.sgu_omv_back.model.UserRepository;
import mx.edu.utez.sgu_omv_back.utils.APIResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.sql.SQLException;
import java.util.List;

@Service
public class UserService {
    @Autowired
    private UserRepository userRepository;

    @Transactional(rollbackFor = {SQLException.class, Exception.class})
    public APIResponse findAll(){
        List<User> users = (List<User>) userRepository.findAll();
        if (users.isEmpty()){
            return new APIResponse("No users found", false, HttpStatus.NOT_FOUND);
        }
        return new APIResponse("Users retrieved successfully", users, false, HttpStatus.OK);
    }

    @Transactional(rollbackFor = {SQLException.class, Exception.class})
    public APIResponse findById(Long id) {
        try {
            User found = userRepository.findById(id).orElse(null);
            if (found == null) {
                return new APIResponse("User not found", false, HttpStatus.NOT_FOUND);
            }
            return new APIResponse("User retrieved successfully", found, false, HttpStatus.OK);
        } catch (Exception e) {
            return new APIResponse("Error finding user: " + e.getMessage(), true, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @Transactional(rollbackFor = {SQLException.class, Exception.class})
    public APIResponse save(User user){
        User saved = userRepository.save(user); // si falla se propaga la excepción
        return new APIResponse("User saved successfully", saved, false, HttpStatus.CREATED);
    }

    @Transactional(rollbackFor = {SQLException.class, Exception.class})
    public APIResponse update(User user){
        if(userRepository.findById(user.getId()).isEmpty()){
            return new APIResponse("User not found", false, HttpStatus.NOT_FOUND);
        }
        User saved = userRepository.save(user);
        return new APIResponse("User updated successfully", saved, false, HttpStatus.OK);
    }

    @Transactional(rollbackFor = {SQLException.class, Exception.class})
    public APIResponse delete(Long id){
        try{
            User user = userRepository.findById(id).orElse(null);
            if (user == null) {
                return new APIResponse("User not found", false, HttpStatus.NOT_FOUND);
            }
            userRepository.delete(user);
            return new APIResponse("User deleted successfully", false, HttpStatus.OK);
        }catch (Exception e){
            return new APIResponse("Error deleting user: " + e.getMessage(), true, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }


}
