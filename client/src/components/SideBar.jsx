import React from 'react'

const SideBar = ({ result }) => {
  if (!result?.subTopics || !result?.questions?.short || !result?.questions?.long) {
    return null
  }

  return (
    <div className='bg-white rounded-2xl border border-gray-200 shadow-sm p-5 space-y-6'>
      <div className='flex items-center gap-2'>
        <span className='text-xl'>📌</span>
        <h3 className='text-lg font-semibold text-indigo-600'>Quick Exam View</h3>
      </div>

      <section>
        <p className='text-sm font-semibold text-gray-700 mb-3'>
          ⭐ Sub Topics (Priority Wise)
        </p>

        {Object.entries(result.subTopics).map(([star, topics]) => (
          <div key={star} className='mb-3 rounded-lg bg-gray-50 border border-gray-200 p-3'>
            <p className='text-sm font-semibold text-yellow-600 mb-1'>{star}</p>

            <ul className='list-disc list-inside text-sm text-gray-700 space-y-1'>
              {topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <section className='bg-yellow-50 rounded-lg border border-yellow-200 p-3'>
        <p className='text-sm font-semibold text-gray-700 mb-1'>
          🔥 Exam Important Questions
        </p>
        <section>
        <div className='mb-4 rounded-lg bg-indigo-50 border border-indigo-200 p-3'>
          <p className='text-sm font-semibold text-indigo-700 mb-1'>
              Short Questions
          </p>
          <ul className='list-decimal pl-8 space-y-2 marker:content-["Q"_counter(list-item)_"._"] marker:font-bold marker:text-blue-600'>
              {result.questions.short.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
        </div>

        <div className='mb-4 rounded-lg bg-purple-50 border border-purple-200 p-3'>
          <p className='text-sm font-semibold text-purple-700 mb-1'>
              Long Questions
          </p>
          <ol className='list-decimal pl-8 space-y-2 marker:content-["Q"_counter(list-item)_"._"] marker:font-bold marker:text-blue-600'>
              {result.questions.long.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ol>
        </div>
        <div className='mb-4 rounded-lg bg-blue-50 border border-blue-200 p-3'>
          <p className='text-sm font-semibold text-blue-700 mb-1'>
              Diagram Questions
          </p>
          <ol className='list-decimal pl-8 space-y-2 marker:content-["Q"_counter(list-item)_"._"] marker:font-bold marker:text-blue-600'>

            <li>
              {result.questions.diagram}
            </li>
          </ol>
        </div>
      </section>
      </section>
      
    </div>
  )
}

export default SideBar