package br.com.cesar.meiopagamento.controller;

import br.com.cesar.meiopagamento.dto.MeioPagamentoRequest;
import br.com.cesar.meiopagamento.dto.MeioPagamentoResponse;
import br.com.cesar.meiopagamento.service.MeioPagamentoService;
import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/meios-pagamento")
@CrossOrigin(origins = {
        "http://127.0.0.1:4173",
        "http://localhost:4173",
        "http://127.0.0.1:5173",
        "http://localhost:5173"
})
public class MeioPagamentoController {

    private final MeioPagamentoService service;

    public MeioPagamentoController(MeioPagamentoService service) {
        this.service = service;
    }

    @GetMapping
    public List<MeioPagamentoResponse> listarTodos() {
        return service.listarTodos();
    }

    @GetMapping("/{id}")
    public MeioPagamentoResponse buscarPorId(@PathVariable Long id) {
        return service.buscarPorId(id);
    }

    @PostMapping
    public ResponseEntity<MeioPagamentoResponse> criar(@Valid @RequestBody MeioPagamentoRequest request) {
        MeioPagamentoResponse response = service.criar(request);
        return ResponseEntity
                .created(URI.create("/meios-pagamento/" + response.id()))
                .body(response);
    }

    @PutMapping("/{id}")
    public MeioPagamentoResponse atualizar(@PathVariable Long id, @Valid @RequestBody MeioPagamentoRequest request) {
        return service.atualizar(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable Long id) {
        service.excluir(id);
        return ResponseEntity.noContent().build();
    }
}
