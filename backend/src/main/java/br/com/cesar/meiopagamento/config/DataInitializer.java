package br.com.cesar.meiopagamento.config;

import br.com.cesar.meiopagamento.model.MeioPagamento;
import br.com.cesar.meiopagamento.model.TipoMeioPagamento;
import br.com.cesar.meiopagamento.repository.MeioPagamentoRepository;
import java.math.BigDecimal;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner loadData(MeioPagamentoRepository repository) {
        return args -> {
            if (repository.count() > 0) {
                return;
            }

            repository.save(build("Cartão de Crédito", "5000.00", TipoMeioPagamento.ELETRONICO));
            repository.save(build("PIX", "3000.00", TipoMeioPagamento.ELETRONICO));
            repository.save(build("Vale Alimentação", "1200.00", TipoMeioPagamento.FISICO));
        };
    }

    private MeioPagamento build(String nome, String valorMaximo, TipoMeioPagamento tipo) {
        MeioPagamento entity = new MeioPagamento();
        entity.setNome(nome);
        entity.setValorMaximo(new BigDecimal(valorMaximo));
        entity.setTipo(tipo);
        return entity;
    }
}
