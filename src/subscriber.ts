export class Subscriber {
  firstName: string;
  lastName: string;
  email: string;
  group: string;
  joinedOn: Date;
  consent: string;

  constructor(
    firstName: string,
    lastName: string,
    email: string,
    group: string,
    joinedOn: Date,
    consent: string,
  ) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;
    this.group = group;
    this.joinedOn = joinedOn;
    this.consent = consent;
  }
}
