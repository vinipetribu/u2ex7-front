package br.com.cesar.meiopagamento.repository;

import br.com.cesar.meiopagamento.model.MeioPagamento;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MeioPagamentoRepository extends JpaRepository<MeioPagamento, Long> {
}
