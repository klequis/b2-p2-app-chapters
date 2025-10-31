export function StateChangeHistoryCardHeader(props: {submissionHistoryLength: number}) {
  return (
    <div class="card-header bg-secondary text-white d-flex justify-content-between align-items-center">
      <h3 class="mb-0">Pending State Change History</h3>
      <small class="text-light">
        {props.submissionHistoryLength} state transitions
      </small>
    </div>
  )
}
