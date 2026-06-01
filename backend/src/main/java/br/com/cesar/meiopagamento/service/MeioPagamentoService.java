package br.com.cesar.meiopagamento.service;

import br.com.cesar.meiopagamento.dto.MeioPagamentoRequest;
import br.com.cesar.meiopagamento.dto.MeioPagamentoResponse;
import br.com.cesar.meiopagamento.exception.RecursoNaoEncontradoException;
import br.com.cesar.meiopagamento.model.MeioPagamento;
import br.com.cesar.meiopagamento.repository.MeioPagamentoRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class MeioPagamentoService {

    private final MeioPagamentoRepository repository;

    public MeioPagamentoService(MeioPagamentoRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<MeioPagamentoResponse> listarTodos() {
        return repository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public MeioPagamentoResponse buscarPorId(Long id) {
        return toResponse(buscarEntidade(id));
    }

    @Transactional
    public MeioPagamentoResponse criar(MeioPagamentoRequest request) {
        MeioPagamento entity = new MeioPagamento();
        applyRequest(entity, request);
        return toResponse(repository.save(entity));
    }

    @Transactional
    public MeioPagamentoResponse atualizar(Long id, MeioPagamentoRequest request) {
        MeioPagamento entity = buscarEntidade(id);
        applyRequest(entity, request);
        return toResponse(repository.save(entity));
    }

    @Transactional
    public void excluir(Long id) {
        MeioPagamento entity = buscarEntidade(id);
        repository.delete(entity);
    }

    private MeioPagamento buscarEntidade(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Meio de pagamento não encontrado para o id " + id + "."));
    }

    private void applyRequest(MeioPagamento entity, MeioPagamentoRequest request) {
        entity.setNome(request.nome().trim());
        entity.setValorMaximo(request.valorMaximo());
        entity.setTipo(request.tipo());
    }

    private MeioPagamentoResponse toResponse(MeioPagamento entity) {
        return new MeioPagamentoResponse(
                entity.getId(),
                entity.getNome(),
                entity.getValorMaximo(),
                entity.getTipo()
        );
    }
}
