package com.rotas.model;

public class Trecho {
    private int id;
    private int origemId;
    private int destinoId;
    private double distanciaKm;
    private int tempoMinutos;

    public Trecho() {}

    public Trecho(int id, int origemId, int destinoId, double distanciaKm, int tempoMinutos) {
        this.id = id;
        this.origemId = origemId;
        this.destinoId = destinoId;
        this.distanciaKm = distanciaKm;
        this.tempoMinutos = tempoMinutos;
    }

    public Trecho(int origemId, int destinoId, double distanciaKm, int tempoMinutos) {
        this.origemId = origemId;
        this.destinoId = destinoId;
        this.distanciaKm = distanciaKm;
        this.tempoMinutos = tempoMinutos;
    }

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }

    public int getOrigemId() { return origemId; }
    public void setOrigemId(int origemId) { this.origemId = origemId; }

    public int getDestinoId() { return destinoId; }
    public void setDestinoId(int destinoId) { this.destinoId = destinoId; }

    public double getDistanciaKm() { return distanciaKm; }
    public void setDistanciaKm(double distanciaKm) { this.distanciaKm = distanciaKm; }

    public int getTempoMinutos() { return tempoMinutos; }
    public void setTempoMinutos(int tempoMinutos) { this.tempoMinutos = tempoMinutos; }
}
