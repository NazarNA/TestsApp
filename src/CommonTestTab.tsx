import React, { useState } from 'react'
import { ITestItem } from './constants'
import { Button, Radio, Space } from 'antd'

interface ICommonTestTabProps {
  tests: ITestItem[]
}

const CommonTestTab: React.FC<ICommonTestTabProps> = ({ tests }) => {

  const [correct, setCorrect] = useState(tests.map(item => ({
    correct: item.correct,
    ansver: ''
  })))
  const [calculated, setCalculated] = useState<string[]>([])

  const quizValueEjector = (index: number) => {
    return correct?.[index]?.ansver
  }
  const quizCorrectValueEjector = (index: number) => {
    return correct?.[index]?.correct
  }

  const calculatedValueEjector = (index: number) => {
    return calculated?.[index]
  }

  const quizValueSetter = (index: number, value: string) => {
    setCorrect(prev => prev.map((el, idx) => idx === index ? { ...el, ansver: value } : el))
  }

  const calculateCorrectAnsvers = () => {
    setCalculated(correct.map(el => el.ansver === el.correct ? 'border border-success rounded' : 'border border-danger rounded'))
  }

  return (
    <div className='d-flex flex-column justify-content-start align-items-center justify-self-center gap-5 w-100 pt-5 pb-3' >
      <div className='counter' >
        <div>
          Ansvers: {correct.filter(el => el.ansver).length} from {tests?.length}
        </div>
        <div>
          {calculated?.length ? <>Correct ansver {calculated?.filter(el => el.includes('success')).length} from {tests?.length}</> : null}
        </div>
      </div>
      <div className='reset' >
        <Button type='primary' onClick={() => calculateCorrectAnsvers()} > Finish </Button>
        <Button danger type='primary' onClick={() => window.location.reload()} > Reset </Button>
      </div>
      {
        tests.map((question, index) => (
          <div style={{ width: '50%' }} className={`d-flex flex-column align-items-start justify-content-start gap-1 ${calculatedValueEjector(index)}  p-3 border rounded`} >
            <h6 className='m-0 p-0' >
              {index + 1}. {question.question}
            </h6>
            <Radio.Group value={quizValueEjector(index)} onChange={(event) => quizValueSetter(index, event.target.value)} >
              <Space direction="vertical">
                {question.ansvers.map(ansver => (
                  <Radio value={ansver}>{ansver}</Radio>
                ))}
              </Space>
            </Radio.Group>
            {calculatedValueEjector(index)?.includes('danger') ? <div>Відповідь: {quizCorrectValueEjector(index)}</div> : null}
          </div>
        ))
      }
    </div>
  )
}

export default CommonTestTab