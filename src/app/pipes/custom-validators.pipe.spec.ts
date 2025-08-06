import { CustomValidatorsPipe } from './custom-validators.pipe';

describe('CustomValidatorsPipe', () => {
  it('create an instance', () => {
    const pipe = new CustomValidatorsPipe();
    expect(pipe).toBeTruthy();
  });
});
