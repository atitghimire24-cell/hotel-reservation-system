import { FaExclamationTriangle } from 'react-icons/fa'

const ErrorMessage = ({ message }) => {
  if (!message) return null
  
  return (
    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4">
      <div className="flex items-center">
        <FaExclamationTriangle className="mr-2" />
        <span>{message}</span>
      </div>
    </div>
  )
}

export default ErrorMessage