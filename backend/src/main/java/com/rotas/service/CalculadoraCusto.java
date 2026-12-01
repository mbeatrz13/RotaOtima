package com.rotas.service;

import com.rotas.model.Trecho;

public class CalculadoraCusto {

    public static double calcularPeso(
            Trecho trecho,
            String criterio,
            String transito,
            String clima,
            String incidente
    ) {
        if ("distancia".equalsIgnoreCase(criterio)) {
            return trecho.getDistanciaKm();
        }

        double tempoBase = trecho.getTempoMinutos();

        double fatorTransito = 1.0;
        if ("moderado".equalsIgnoreCase(transito)) {
            fatorTransito = 1.3;
        } else if ("intenso".equalsIgnoreCase(transito)) {
            fatorTransito = 1.8;
        }

        double fatorClima = 1.0;
        if ("chuva_leve".equalsIgnoreCase(clima) || "chuva".equalsIgnoreCase(clima)) {
            fatorClima = 1.2;
        } else if ("tempestade".equalsIgnoreCase(clima)) {
            fatorClima = 1.5;
        }

        double penalidadeMinutos = 0.0;
        if ("acidente".equalsIgnoreCase(incidente)) {
            penalidadeMinutos = 15.0;
        } else if ("obras".equalsIgnoreCase(incidente)) {
            penalidadeMinutos = 8.0;
        }

        return (tempoBase * fatorTransito * fatorClima) + penalidadeMinutos;
    }
}
