package mx.edu.utez.sgu_omv_back.controller;

import mx.edu.utez.sgu_omv_back.model.User;
import mx.edu.utez.sgu_omv_back.service.UserService;
import mx.edu.utez.sgu_omv_back.utils.APIResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {
    @Autowired
    private UserService userService;

    @GetMapping("/")
    public ResponseEntity<APIResponse>findAll(){
        APIResponse response = userService.findAll();
        return new ResponseEntity<>(response, response.getStatus());
    }

    @GetMapping("/{id}")
    public ResponseEntity<APIResponse> findById(@PathVariable Long id){
        APIResponse response = userService.findById(id);
        return new ResponseEntity<>(response, response.getStatus());
    }

    @PostMapping("/")
    public ResponseEntity<APIResponse> save(@RequestBody User user){
        APIResponse response = userService.save(user);
        return new ResponseEntity<>(response, response.getStatus());
    }

    @PutMapping("/")
    public ResponseEntity<APIResponse> update(@RequestBody User user){
        APIResponse response = userService.update(user);
        return new ResponseEntity<>(response, response.getStatus());
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<APIResponse> delete(@PathVariable Long id){
        APIResponse response = userService.delete(id);
        return new ResponseEntity<>(response, response.getStatus());
    }

}
