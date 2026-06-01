package br.com.cesar.meiopagamento.dto;

import br.com.cesar.meiopagamento.model.TipoMeioPagamento;
import java.math.BigDecimal;

public record MeioPagamentoResponse(
        Long id,
        String nome,
        BigDecimal valorMaximo,
        TipoMeioPagamento tipo
) {
}
