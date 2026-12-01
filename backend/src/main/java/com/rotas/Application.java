package com.rotas;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication 
public class Application {

    public static void main(String[] args){
        SpringApplication.run(Application.class, args);
        System.out.println(">>> Back-end rodando com sucesso na porta 8080!");
    }

}
