interface IExamAnswer {
  questionId: number
  optionIds: number[]
}

type IExamAnswers = IExamAnswer[]

interface IQuestionOption {
  optionId: number
  optionText: string
  isCorrect?: boolean
  displaySort?: number
}

type IQuestionOptions = IQuestionOption[]
