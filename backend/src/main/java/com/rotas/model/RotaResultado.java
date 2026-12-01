package com.rotas.model;

import java.util.List;

public class RotaResultado {
    private List<Ponto> caminho;
    private double distanciaKm;
    private int tempoMinutos;
    private String detalhes;

    public RotaResultado() {}

    public RotaResultado(List<Ponto> caminho, double distanciaKm, int tempoMinutos, String detalhes) {
        this.caminho = caminho;
        this.distanciaKm = distanciaKm;
        this.tempoMinutos = tempoMinutos;
        this.detalhes = detalhes;
    }

    public List<Ponto> getCaminho() { return caminho; }
    public void setCaminho(List<Ponto> caminho) { this.caminho = caminho; }

    public double getDistanciaKm() { return distanciaKm; }
    public void setDistanciaKm(double distanciaKm) { this.distanciaKm = distanciaKm; }

    public int getTempoMinutos() { return tempoMinutos; }
    public void setTempoMinutos(int tempoMinutos) { this.tempoMinutos = tempoMinutos; }

    public String getDetalhes() { return detalhes; }
    public void setDetalhes(String detalhes) { this.detalhes = detalhes; }
}
