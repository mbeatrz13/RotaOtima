package com.rotas.model;

public class Ponto {
    private int id;
    private String nome;
    private String categoria;
    private String endereco;
    private double latitude;
    private double longitude;

    public Ponto() {}

    public Ponto(int id, String nome, String categoria, String endereco, double latitude, double longitude) {
        this.id = id;
        this.nome = nome;
        this.categoria = categoria;
        this.endereco = endereco;
        this.latitude = latitude;
        this.longitude = longitude;
    }

    public Ponto(String nome, String categoria, String endereco, double latitude, double longitude) {
        this.nome = nome;
        this.categoria = categoria;
        this.endereco = endereco;
        this.latitude = latitude;
        this.longitude = longitude;
    }

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }

    public String getCategoria() { return categoria; }
    public void setCategoria(String categoria) { this.categoria = categoria; }

    public String getEndereco() { return endereco; }
    public void setEndereco(String endereco) { this.endereco = endereco; }

    public double getLatitude() { return latitude; }
    public void setLatitude(double latitude) { this.latitude = latitude; }

    public double getLongitude() { return longitude; }
    public void setLongitude(double longitude) { this.longitude = longitude; }
}
