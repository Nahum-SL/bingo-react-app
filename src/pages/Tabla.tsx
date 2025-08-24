import React, { useState } from 'react';
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

type BingoData = {
  B: number[];
  I: number[];
  N: number[];
  G: number[];
  O: number[];
};

type Ganador = {
  nombre: string;
  numero: number;
};

// Genera 15 números ordenados dentro del rango
const generateOrderedColumn = (min: number, max: number): number[] => {
  const range = Array.from({ length: max - min + 1 }, (_, i) => i + min);
  return range.slice(0, 15); // Asegura que haya exactamente 15 números
};

const Tabla: React.FC = () => {
  const [bingoData] = useState<BingoData>({
    B: generateOrderedColumn(1, 15),
    I: generateOrderedColumn(16, 30),
    N: generateOrderedColumn(31, 45),
    G: generateOrderedColumn(46, 60),
    O: generateOrderedColumn(61, 75)
  });

  const [ganadores, setGanadores] = useState<Ganador[]>([]);
  const [nombre, setNombre] = useState('');
  const [numero, setNumero] = useState<number | ''>('');

  const handleAdd = () => {
    if (nombre.trim() && numero !== '') {
      setGanadores([...ganadores, { nombre, numero: Number(numero) }]);
      setNombre('');
      setNumero('');
    }
  };

  const handleDelete = (index: number) => {
    const nuevos = [...ganadores];
    nuevos.splice(index, 1);
    setGanadores(nuevos);
  };

  const maxRows = 15;

  return (
    <div className="container py-4">
      <h1 className="text-center mb-4">🎱 Tablero de Bingo</h1>

      <div className="row">
        {/* Tabla principal */}
        <div className="col-md-8">
          <div className="card">
            <div className="card-header bg-primary text-white text-center">
              BINGO
            </div>
            <div className="card-body">
              <Table striped bordered hover responsive className="text-center">
                <thead className="table-primary">
                  <tr>
                    <th>B</th>
                    <th>I</th>
                    <th>N</th>
                    <th>G</th>
                    <th>O</th>
                  </tr>
                </thead>
                <tbody>
                  {[...Array(maxRows)].map((_, i) => (
                    <tr key={i}>
                      {(['B', 'I', 'N', 'G', 'O'] as (keyof BingoData)[]).map((letter) => {
                        const num = bingoData[letter][i];
                        const marcado = ganadores.some((g) => g.numero === num);
                        return (
                          <td
                            key={letter}
                            className={marcado ? 'bg-warning fw-bold' : ''}
                          >
                            {num !== undefined ? num : '-'}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </div>
        </div>

        {/* Panel lateral */}
        <div className="col-md-4">
          <div className="card mb-3">
            <div className="card-header bg-info text-white">Añadir ganador</div>
            <div className="card-body">
              <Form>
                <Form.Group className="mb-2">
                  <Form.Label>Nombre</Form.Label>
                  <Form.Control
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ej. Nahum"
                  />
                </Form.Group>
                <Form.Group className="mb-2">
                  <Form.Label>Número</Form.Label>
                  <Form.Control
                    type="number"
                    value={numero}
                    onChange={(e) =>
                      setNumero(e.target.value === '' ? '' : Number(e.target.value))
                    }
                    placeholder="Ej. 45"
                  />
                </Form.Group>
                <Button
                  variant="success"
                  onClick={handleAdd}
                  disabled={!nombre || numero === ''}
                >
                  Añadir
                </Button>
              </Form>
            </div>
          </div>

          <div className="card">
            <div className="card-header bg-success text-white">Ganadores por número</div>
            <div className="card-body">
              {ganadores.length === 0 ? (
                <p className="text-muted">No hay ganadores aún.</p>
              ) : (
                <ul className="list-group">
                  {ganadores.map((g, index) => (
                    <li
                      key={index}
                      className="list-group-item d-flex justify-content-between align-items-center"
                    >
                      Número {g.numero}
                      <div>
                        <span className="badge bg-success rounded-pill me-2">{g.nombre}</span>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => handleDelete(index)}
                        >
                          ✖
                        </Button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tabla;
