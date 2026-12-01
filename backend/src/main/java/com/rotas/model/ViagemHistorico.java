package com.rotas.model;

import java.util.ArrayList;
import java.util.List;

public class ViagemHistorico {
    private int id;
    private int usuarioId;
    private String origem;
    private String destino;
    private List<String> paradas = new ArrayList<>();
    private double distanciaKm;
    private int tempoMinutos;
    private String diaSemana;
    private String clima;
    private String transito;
    private String incidente;
    private String data;

    public ViagemHistorico() {}

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }

    public int getUsuarioId() { return usuarioId; }
    public void setUsuarioId(int usuarioId) { this.usuarioId = usuarioId; }

    public String getOrigem() { return origem; }
    public void setOrigem(String origem) { this.origem = origem; }

    public String getDestino() { return destino; }
    public void setDestino(String destino) { this.destino = destino; }

    public List<String> getParadas() { return paradas; }
    public void setParadas(List<String> paradas) { this.paradas = paradas; }

    public double getDistanciaKm() { return distanciaKm; }
    public void setDistanciaKm(double distanciaKm) { this.distanciaKm = distanciaKm; }

    public int getTempoMinutos() { return tempoMinutos; }
    public void setTempoMinutos(int tempoMinutos) { this.tempoMinutos = tempoMinutos; }

    public String getDiaSemana() { return diaSemana; }
    public void setDiaSemana(String diaSemana) { this.diaSemana = diaSemana; }

    public String getClima() { return clima; }
    public void setClima(String clima) { this.clima = clima; }

    public String getTransito() { return transito; }
    public void setTransito(String transito) { this.transito = transito; }

    public String getIncidente() { return incidente; }
    public void setIncidente(String incidente) { this.incidente = incidente; }

    public String getData() { return data; }
    public void setData(String data) { this.data = data; }
}
