'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Plus, Trash2, Hash } from 'lucide-react'

interface FormulaElement {
  id: string
  type: 'indicator' | 'operator' | 'parenthesis' | 'number'
  value: string
}

interface Indicador {
  id: string
  nombre: string
}

interface FormulaBuilderProps {
  indicadores: Indicador[]
  value: string | null
  onChange: (formula: string | null) => void
  currentIndicadorId: string
}

export const FormulaBuilder: React.FC<FormulaBuilderProps> = ({
  indicadores,
  value,
  onChange,
  currentIndicadorId
}) => {
  const [elements, setElements] = useState<FormulaElement[]>(() => {
    if (!value) return []

    // Parse formula like $$("indicador 1" + "indicador 2") / "indicador 3"$$
    const parsed: FormulaElement[] = []
    // Regex que captura: "texto entre comillas", números, operadores, paréntesis - EN ORDEN
    const regex = /"[^"]+"|\d+\.?\d*|[+\-*/()]/g
    const matches = value.matchAll(regex)
    let id = 0

    for (const match of matches) {
      const val = match[0].trim()
      if (!val) continue

      if (val === '(' || val === ')') {
        // Es un paréntesis
        parsed.push({ id: `${id++}`, type: 'parenthesis', value: val })
      } else if (['+', '-', '*', '/'].includes(val)) {
        // Es un operador
        parsed.push({ id: `${id++}`, type: 'operator', value: val })
      } else if (val.startsWith('"') && val.endsWith('"')) {
        // Es un indicador entre comillas "nombre"
        const name = val.slice(1, -1) // Quita las comillas
        const ind = indicadores.find(i => i.nombre === name)
        if (ind) {
          parsed.push({ id: `${id++}`, type: 'indicator', value: ind.id })
        }
      } else if (!isNaN(parseFloat(val))) {
        // Es un número
        parsed.push({ id: `${id++}`, type: 'number', value: val })
      }
    }

    return parsed
  })

  const [selectedIndicador, setSelectedIndicador] = useState<string>('')
  const [selectedOperator, setSelectedOperator] = useState<string>('')
  const [selectedParenthesis, setSelectedParenthesis] = useState<string>('')
  const [numberValue, setNumberValue] = useState<string>('')

  const operators = [
    { key: '+', label: '+' },
    { key: '-', label: '-' },
    { key: '*', label: '×' },
    { key: '/', label: '÷' }
  ]

  const parentheses = [
    { key: '(', label: '( - Abrir' },
    { key: ')', label: ') - Cerrar' }
  ]

  const updateFormula = (newElements: FormulaElement[]) => {
    setElements(newElements)

    if (newElements.length === 0) {
      onChange(null)
      return
    }

    // Build formula string: $$("indicador 1" + "indicador 2") / "indicador 3"$$
    const formulaParts = newElements.map(el => {
      if (el.type === 'indicator') {
        const ind = indicadores.find(i => i.id === el.value)
        return ind ? `"${ind.nombre}"` : ''
      } else if (el.type === 'number') {
        return el.value
      } else if (el.type === 'parenthesis') {
        return el.value
      }
      return ` ${el.value} `
    })

    const formula = `$$${formulaParts.join('').trim()}$$`
    onChange(formula)
  }

  const addIndicator = () => {
    if (!selectedIndicador) return

    const newElements = [...elements, {
      id: `${Date.now()}`,
      type: 'indicator' as const,
      value: selectedIndicador
    }]
    updateFormula(newElements)
    setSelectedIndicador('')
  }

  const addOperator = () => {
    if (!selectedOperator || elements.length === 0) return

    const lastElement = elements[elements.length - 1]
    if (lastElement.type === 'operator') return // No permitir dos operadores seguidos

    const newElements = [...elements, {
      id: `${Date.now()}`,
      type: 'operator' as const,
      value: selectedOperator
    }]
    updateFormula(newElements)
    setSelectedOperator('')
  }

  const addParenthesis = () => {
    if (!selectedParenthesis) return

    const newElements = [...elements, {
      id: `${Date.now()}`,
      type: 'parenthesis' as const,
      value: selectedParenthesis
    }]
    updateFormula(newElements)
    setSelectedParenthesis('')
  }

  const addNumber = () => {
    if (!numberValue || numberValue.trim() === '') return

    // Validar que sea un número válido
    const numValue = parseFloat(numberValue)
    if (isNaN(numValue)) return

    const newElements = [...elements, {
      id: `${Date.now()}`,
      type: 'number' as const,
      value: numValue.toString()
    }]
    updateFormula(newElements)
    setNumberValue('')
  }

  const removeElement = (id: string) => {
    const newElements = elements.filter(el => el.id !== id)
    updateFormula(newElements)
  }

  // Filtrar indicadores disponibles (excluir el actual y los que no tienen nombre)
  const availableIndicadores = indicadores.filter(i =>
    i.id !== currentIndicadorId && i.nombre.trim() !== ''
  )

  const getOperatorLabel = (op: string) => {
    const operator = operators.find(o => o.key === op)
    return operator?.label || op
  }

  return (
    <div className="space-y-3">
      {/* Formula Display */}
      {elements.length > 0 && (
        <div className="flex flex-wrap gap-2 p-3 bg-muted/30 rounded-lg min-h-[48px] items-center">
          {elements.map((element) => (
            <div key={element.id} className="flex items-center gap-1">
              {element.type === 'indicator' ? (
                <Badge variant="secondary" className="pr-1 gap-1">
                  {indicadores.find(i => i.id === element.value)?.nombre || 'Desconocido'}
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-4 w-4 p-0 hover:bg-transparent"
                    onClick={() => removeElement(element.id)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </Badge>
              ) : element.type === 'number' ? (
                <Badge variant="outline" className="pr-1 gap-1">
                  <Hash className="w-3 h-3 mr-1" />
                  {element.value}
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-4 w-4 p-0 hover:bg-transparent"
                    onClick={() => removeElement(element.id)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </Badge>
              ) : element.type === 'parenthesis' ? (
                <Badge variant="default" className="pr-1 gap-1">
                  {element.value}
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-4 w-4 p-0 hover:bg-transparent"
                    onClick={() => removeElement(element.id)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </Badge>
              ) : (
                <Badge variant="outline" className="pr-1 gap-1">
                  {getOperatorLabel(element.value)}
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-4 w-4 p-0 hover:bg-transparent"
                    onClick={() => removeElement(element.id)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </Badge>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Add Indicator */}
      <div className="flex gap-2">
        <Select value={selectedIndicador} onValueChange={setSelectedIndicador}>
          <SelectTrigger className="flex-grow">
            <SelectValue placeholder="Seleccionar indicador" />
          </SelectTrigger>
          <SelectContent>
            {availableIndicadores.map((ind) => (
              <SelectItem key={ind.id} value={ind.id}>
                {ind.nombre}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          type="button"
          onClick={addIndicator}
          disabled={!selectedIndicador}
          variant="outline"
          size="sm"
        >
          <Plus className="w-4 h-4 mr-1" />
          Indicador
        </Button>
      </div>

      {/* Add Operator */}
      <div className="flex gap-2">
        <Select value={selectedOperator} onValueChange={setSelectedOperator}>
          <SelectTrigger className="flex-grow">
            <SelectValue placeholder="Seleccionar operador" />
          </SelectTrigger>
          <SelectContent>
            {operators.map((op) => (
              <SelectItem key={op.key} value={op.key}>
                {op.label} ({op.key})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          type="button"
          onClick={addOperator}
          disabled={!selectedOperator || elements.length === 0 || elements[elements.length - 1]?.type === 'operator'}
          variant="outline"
          size="sm"
        >
          <Plus className="w-4 h-4 mr-1" />
          Operador
        </Button>
      </div>

      {/* Add Parenthesis */}
      <div className="flex gap-2">
        <Select value={selectedParenthesis} onValueChange={setSelectedParenthesis}>
          <SelectTrigger className="flex-grow">
            <SelectValue placeholder="Seleccionar paréntesis" />
          </SelectTrigger>
          <SelectContent>
            {parentheses.map((p) => (
              <SelectItem key={p.key} value={p.key}>
                {p.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          type="button"
          onClick={addParenthesis}
          disabled={!selectedParenthesis}
          variant="outline"
          size="sm"
        >
          <Plus className="w-4 h-4 mr-1" />
          Paréntesis
        </Button>
      </div>

      {/* Add Number */}
      <div className="flex gap-2">
        <Input
          type="number"
          placeholder="Ingresar número"
          value={numberValue}
          onChange={(e) => setNumberValue(e.target.value)}
          className="flex-grow"
          min="0"
          step="0.01"
        />
        <Button
          type="button"
          onClick={addNumber}
          disabled={!numberValue || numberValue.trim() === ''}
          variant="outline"
          size="sm"
        >
          <Plus className="w-4 h-4 mr-1" />
          Número
        </Button>
      </div>

      {availableIndicadores.length === 0 && (
        <p className="text-sm text-muted-foreground italic">
          Agrega otros indicadores primero para crear una fórmula
        </p>
      )}
    </div>
  )
}
