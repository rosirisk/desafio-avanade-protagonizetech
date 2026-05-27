import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TarefaService } from '../../../Services/tarefa.service';
import { Tarefa } from '../../../Models/tarefa';

@Component({
  selector: 'app-tarefa',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tarefa.html',
  styleUrls: ['./tarefa.css']
})
export class TarefaComponent implements OnInit {
  
  tarefas: Tarefa[] = [];

  novaTarefa: any = {
    titulo: '',
    descricao: '',
    status: 'Pendente'
  };

  constructor(private tarefaService: TarefaService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.listarTarefas();
  }

  listarTarefas(): void {
    this.tarefaService.listar().subscribe({
      next: (dados: Tarefa[]) => {
        this.tarefas = dados;
        this.cdr.detectChanges();
      },
      error: (erro: any) => {
        console.error('Erro ao buscar tarefas:', erro);
      }
    });
  }

  salvarTarefa(): void {
    if (!this.novaTarefa.titulo.trim() || !this.novaTarefa.descricao.trim()) {
      return;
    }

    
    const tarefaParaSalvar = {
      ...this.novaTarefa,
      dataCriacao: new Date().toISOString(),
      
    };

    this.tarefaService.criar(tarefaParaSalvar).subscribe({
      next: () => {
        alert('Tarefa salva com sucesso!');
        this.listarTarefas();
        this.novaTarefa = {
          titulo: '',
          descricao: '',
          status: 'Pendente'
        };
        this.cdr.detectChanges();
      },
      error: (erro: any) => {
        console.error('Erro ao salvar tarefa:', erro);
        alert('Erro ao salvar a tarefa. Verifique o console.');
      }
    });
  }

  alterarStatus(tarefa: Tarefa): void {
    const idTarefa = tarefa.id !== undefined ? tarefa.id : (tarefa as any).Id;
    if (idTarefa === undefined) {
      console.error('Não foi possível encontrar o ID da tarefa para atualizar.');
      return;
    }

    const novoStatus = tarefa.status === 'Pendente' ? 'Concluído' : 'Pendente';
    const tarefaAtualizada = { ...tarefa, status: novoStatus };

    this.tarefaService.atualizar(idTarefa, tarefaAtualizada).subscribe({
      next: () => {
        this.listarTarefas();
      },
      error: (erro: any) => {
        console.error('Erro ao atualizar status:', erro);
      }
    });
  }

  deletarTarefa(tarefa: any): void {
    if (confirm('Deseja realmente excluir esta tarefa?')) {
      const id = tarefa.id !== undefined ? tarefa.id : tarefa.Id;
      
      if (id === undefined || id === null) {
        console.error('O ID da tarefa veio nulo ou indefinido.');
        return;
      }
      
      this.tarefaService.excluir(id).subscribe({
        next: () => {
          this.listarTarefas();
          this.cdr.detectChanges();
        },
        error: (erro: any) => {
          console.error('Erro ao deletar tarefa:', erro);
        }
      });
    }
  }

  formatarData(tarefa: Tarefa): string {
    return new Date(tarefa.dataCriacao+'Z')
    .toLocaleString('pt-BR', 
      {timeZone:'America/Sao_Paulo',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      })
    .replace(',', '');
  }
}