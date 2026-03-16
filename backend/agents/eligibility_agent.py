def check_eligibility(patient, trials):

    eligible_trials = []

    for trial in trials:

        meta = trial.metadata

        if (
                patient["disease"] == meta["disease"]
                and patient["age"] >= meta["min_age"]
                and patient["age"] <= meta["max_age"]
        ):
            eligible_trials.append(meta["trial_id"])

    return eligible_trials