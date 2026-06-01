package br.com.cesar.meiopagamento.dto;

import br.com.cesar.meiopagamento.model.TipoMeioPagamento;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;

public record MeioPagamentoRequest(
        @NotBlank(message = "O nome é obrigatório.")
        @Size(max = 120, message = "O nome deve ter no máximo 120 caracteres.")
        String nome,

        @NotNull(message = "O valor máximo é obrigatório.")
        @DecimalMin(value = "0.00", inclusive = true, message = "O valor máximo deve ser maior ou igual a zero.")
        BigDecimal valorMaximo,

        @NotNull(message = "O tipo é obrigatório.")
        TipoMeioPagamento tipo
) {
}
