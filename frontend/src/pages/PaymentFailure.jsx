const PaymentFailure = () => {
    return (
      <div className="text-center mt-20">
        <h1 className="text-3xl font-bold text-red-600">❌ Payment Failed!</h1>
        <p className="mt-4 text-gray-600">Something went wrong. Please try again.</p>
        <a href="/rooms" className="mt-6 inline-block bg-blue-600 text-white px-6 py-2 rounded-lg">
          Try Again
        </a>
      </div>
    )
  }
  export default PaymentFailure