'use strict';
const { DATABASE_TABLES } = require("../../constants/model-names.constant");


/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Blogs 
    await queryInterface.bulkInsert(DATABASE_TABLES.FRONT.BLOG, [
      {
        id: 1,
        title: 'New Year’s Resolutions for Pet Owners: How to Keep Your Pet Healthy and Happy in 2026',
        content: `<article>

                <p>A new year is the perfect time for fresh goals—and that includes goals for your pet. Pets rely on us for their health, happiness, and well-being, so small, consistent changes can make a big difference.</p>

                <p>As 2026 begins, these New Year’s resolutions for pet owners can help you create healthier routines and strengthen the bond you share with your furry companion.</p>

                <section>
                  <h2>1. Commit to Regular Vet Care</h2>
                  <p>One of the most important resolutions you can make is prioritizing preventive veterinary care. Annual wellness exams help detect health issues early and ensure your pet stays up to date on vaccinations, parasite prevention, and screenings.</p>
                  <p>If your pet is entering their senior years, consider scheduling checkups twice a year. Preventive care saves money, reduces stress, and keeps small concerns from turning into big problems.</p>
                </section>

                <section>
                  <h2>2. Improve Your Pet’s Nutrition</h2>
                  <p>Nutrition plays a huge role in your pet’s overall health. This year, focus on feeding high-quality food that matches your pet’s age, size, and activity level.</p>
                  <ul>
                    <li>Measure portions to prevent weight gain</li>
                    <li>Limit table scraps and excessive treats</li>
                    <li>Introduce healthy snacks like carrots or pumpkin for dogs</li>
                  </ul>
                  <p>If you’re unsure about your pet’s diet, a quick chat with your veterinarian can help you make better choices without overcomplicating mealtime.</p>
                </section>

                <section>
                  <h2>3. Prioritize Daily Exercise and Play</h2>
                  <p>Regular exercise keeps pets physically fit and mentally stimulated. Dogs benefit from daily walks, interactive play, and training games. Cats thrive with short play sessions using toys that mimic hunting behavior.</p>
                  <p>Aim for consistency rather than perfection. Even 15–20 minutes of focused activity a day can improve your pet’s mood, weight, and behavior. Bonus: it helps pet parents stay active too.</p>
                </section>

                <section>
                  <h2>4. Focus on Mental Stimulation</h2>
                  <p>Bored pets often develop behavioral issues. Make mental enrichment a resolution in 2026.</p>
                  <ul>
                    <li>Rotate toys to keep things interesting</li>
                    <li>Use puzzle feeders or treat-dispensing toys</li>
                    <li>Teach new commands or tricks</li>
                  </ul>
                  <p>Mental exercise can be just as tiring as physical exercise—and much less destructive than a bored pet redecorating your couch.</p>
                </section>

                <section>
                  <h2>5. Stay on Top of Grooming and Dental Care</h2>
                  <p>Grooming isn’t just about looking good—it’s essential for health. Regular brushing reduces shedding, prevents matting, and helps you spot skin issues early.</p>
                  <p>Dental care is often overlooked, but dental disease is one of the most common health problems in pets. Brushing your pet’s teeth, offering dental chews, and scheduling professional cleanings can significantly improve their quality of life.</p>
                </section>

                <section>
                  <h2>6. Create a Safer Home Environment</h2>
                  <p>Make home safety part of your New Year’s checklist. Secure cleaning products, medications, and toxic plants. Check collars, tags, and microchip information to ensure everything is up to date.</p>
                  <p>A safe home is a calm home—for both pets and people.</p>
                </section>

                <section>
                  <h2>7. Make Time for Quality Bonding</h2>
                  <p>Life gets busy, but pets notice when routines change. In 2026, commit to intentional bonding time.</p>
                  <p>This can be as simple as:</p>
                  <ul>
                    <li>A daily cuddle session</li>
                    <li>A quiet walk without distractions</li>
                    <li>Talking to your pet like they totally understand you (they do… mostly)</li>
                  </ul>
                  <p>Strong bonds reduce anxiety and help pets feel secure.</p>
                </section>

                <footer>
                  <h2>Final Thoughts</h2>
                  <p>New Year’s resolutions for pet owners don’t have to be overwhelming. Focus on progress, not perfection. Small, thoughtful habits add up to a healthier, happier life for your pet—and a more joyful one for you.</p>
                  <p>After all, your pet already thinks you’re amazing. These resolutions just help you live up to the reputation.</p>
                </footer>
              </article>`,
        attachment: 'https://ik.imagekit.io/nijuxhsnp/website/New%20Year_s%20Resolutions%20for%20Pet%20Owners%20How%20to%20Keep%20Your%20PetHealthy%20and%20Happy%20in%202026.jpg',
        isPublished: 1,
        publishedAt: new Date(),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 2,
        title: 'Top Winter Safety Tips for Pets: Keeping Them Warm and Healthy',
        content: `<article>


        <p>Winter can be a magical season, but for pets, colder temperatures bring real risks that pet parents shouldn’t ignore. Snow, ice, dry air, and freezing winds can affect your pet’s health more than you might expect.</p>

        <p>Whether you have a dog that loves outdoor adventures or a cat who rules the couch, these winter pet safety tips will help keep your furry family members warm, healthy, and happy all season long.</p>

        <section>
          <h2>1. Protect Pets From Cold Weather</h2>
          <p>Not all pets are built for winter. Short-haired dogs, puppies, senior pets, and small breeds lose body heat quickly and may need extra protection.</p>
          <ul>
            <li>Limit outdoor time during extreme cold</li>
            <li>Use pet sweaters or jackets for dogs that get chilly</li>
            <li>Never leave pets outside unattended in freezing temperatures</li>
          </ul>
          <p>Cats should stay indoors during winter whenever possible. Outdoor cats are at risk of frostbite, hypothermia, and seeking warmth in dangerous places like car engines.</p>
        </section>

        <section>
          <h2>2. Watch for Signs of Hypothermia and Frostbite</h2>
          <p>Knowing the warning signs can save your pet’s life. Symptoms of hypothermia include shivering, lethargy, weakness, and slow breathing.</p>
          <p>Frostbite commonly affects ears, paws, tails, and noses. Pale or bluish skin, swelling, or pain when touched requires immediate veterinary care.</p>
        </section>

        <footer>
          <h2>Final Thoughts</h2>
          <p>Winter doesn’t have to be dangerous for pets when you’re prepared.</p>
        </footer>
      </article>`,
        attachment: 'https://ik.imagekit.io/nijuxhsnp/website/top%20winter%20saftey%20for%20pets.jpg',
        isPublished: 1,
        publishedAt: new Date(),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 3,
        title: 'The Benefits of Annual Vet Checkups and How to Prepare Your Pet',
        content: `<article>
               

                <p>Annual veterinary checkups are one of the most important steps pet parents can take to protect their pet’s long-term health. Even pets that appear perfectly healthy can have underlying issues that only a professional exam can detect.</p>

                <p>Regular vet visits help catch problems early, keep vaccinations up to date, and ensure your furry companion enjoys a longer, happier life.</p>

                <section>
                  <h2>Why Annual Vet Checkups Matter</h2>
                  <p>Pets age faster than humans, which means a lot can change in just one year. An annual wellness exam gives your veterinarian the opportunity to monitor changes in weight, behavior, mobility, and overall health before they turn into serious concerns.</p>

                  <p>During a routine checkup, vets typically:</p>
                  <ul>
                    <li>Perform a full physical exam</li>
                    <li>Check teeth, ears, eyes, and skin</li>
                    <li>Monitor weight and body condition</li>
                    <li>Listen to the heart and lungs</li>
                    <li>Discuss diet, exercise, and lifestyle</li>
                  </ul>

                  <p>These exams help detect issues such as dental disease, arthritis, heart conditions, parasites, and early signs of chronic illness. Early detection often means simpler treatment, lower costs, and better outcomes.</p>
                </section>

                <section>
                  <h2>Preventive Care Saves Money and Stress</h2>
                  <p>One of the biggest benefits of regular vet visits is preventive care. Vaccinations, parasite prevention, and routine screenings can protect pets from illnesses that are expensive—and sometimes life-threatening—to treat later.</p>

                  <p>Preventive care also reduces emergency vet visits, which are stressful for both pets and pet parents. A calm, planned checkup is far better than a rushed trip during a health crisis.</p>
                </section>

                <section>
                  <h2>How Often Should Pets See the Vet?</h2>
                  <p>Most adult dogs and cats should see the vet at least once a year. Puppies, kittens, senior pets, and pets with chronic conditions may need more frequent visits.</p>

                  <p>Senior pets, in particular, benefit from biannual checkups. As pets age, their health can change quickly, and regular monitoring helps maintain comfort and quality of life.</p>
                </section>

                <section>
                  <h2>How to Prepare Your Pet for a Vet Visit</h2>
                  <p>Preparing your pet ahead of time can make the experience smoother and less stressful.</p>

                  <h3>1. Get Them Comfortable With Handling</h3>
                  <p>Practice touching your pet’s paws, ears, and mouth at home. This helps them stay calm during exams and makes vet visits feel more familiar.</p>

                  <h3>2. Use Positive Reinforcement</h3>
                  <p>Bring your pet’s favorite treats or toy. Rewarding calm behavior creates positive associations with the vet clinic.</p>

                  <h3>3. Choose the Right Carrier or Leash</h3>
                  <p>Cats should always travel in a secure carrier lined with a soft blanket. Dogs should be on a comfortable, well-fitted leash or harness.</p>

                  <h3>4. Schedule Wisely</h3>
                  <p>If possible, choose a quieter time of day. Less noise and fewer animals can reduce anxiety, especially for nervous pets.</p>

                  <h3>5. Write Down Questions in Advance</h3>
                  <p>It’s easy to forget concerns during the appointment. Bring a list of questions about diet, behavior changes, vaccinations, or preventive care.</p>
                </section>

                <section>
                  <h2>What to Bring to the Appointment</h2>
                  <ul>
                    <li>Medical and vaccination records</li>
                    <li>A list of medications or supplements</li>
                    <li>Notes about changes in appetite, behavior, or energy levels</li>
                    <li>Stool or urine samples, if requested</li>
                  </ul>

                  <p>Sharing accurate information helps your vet provide the best care possible.</p>
                </section>

                <section>
                  <h2>Making Vet Visits Less Stressful Over Time</h2>
                  <p>Consistency matters. When vet visits are routine rather than rare, pets become more comfortable with the experience. Staying calm yourself also helps—pets are experts at reading our emotions.</p>
                </section>

                <footer>
                  <h2>Final Thoughts</h2>
                  <p>Annual vet checkups are a cornerstone of responsible pet care. They help prevent illness, extend your pet’s lifespan, and give you peace of mind knowing your pet is thriving.</p>
                  <p>A little preparation goes a long way, and those yearly visits are one of the best gifts you can give your pet—right up there with belly rubs and treats.</p>
                </footer>
              </article>`,
        attachment: 'https://ik.imagekit.io/nijuxhsnp/website/TheBenefits%20of%20Annual%20Vet%20Checkup.jpg',
        isPublished: 1,
        publishedAt: new Date(),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 4,
        title: 'Homemade Treats for Dogs and Cats: Easy and Healthy Recipes',
        content: `<article>
        
          <p>Making homemade treats for your dog or cat is a simple and rewarding way to support their health while strengthening your bond. Store-bought treats can be convenient, but many contain preservatives, fillers, or artificial ingredients that don’t add nutritional value.</p>

          <p>Homemade pet treats give you full control over what goes into your pet’s body—and they usually earn you some serious tail wags and purrs.</p>

          <section>
            <h2>Why Choose Homemade Pet Treats?</h2>
            <p>One of the biggest benefits of homemade dog and cat treats is ingredient transparency. You know exactly what your pet is eating, which is especially helpful for pets with allergies, sensitive stomachs, or weight management needs.</p>

            <p>Homemade treats can:</p>
            <ul>
              <li>Support better digestion</li>
              <li>Reduce exposure to artificial additives</li>
              <li>Help with portion control</li>
              <li>Be customized for dietary needs</li>
            </ul>

            <p>They’re also cost-effective and a great way to use wholesome ingredients you already have at home.</p>
          </section>

          <section>
            <h2>Safe Ingredients for Homemade Pet Treats</h2>
            <p>Before you start, it’s important to know which foods are safe for pets.</p>

            <h3>Dog-safe ingredients include:</h3>
            <ul>
              <li>Peanut butter (xylitol-free)</li>
              <li>Pumpkin puree (plain, unsweetened)</li>
              <li>Oats</li>
              <li>Sweet potatoes</li>
              <li>Carrots</li>
              <li>Eggs</li>
            </ul>

            <h3>Cat-safe ingredients include:</h3>
            <ul>
              <li>Cooked chicken or turkey (unseasoned)</li>
              <li>Canned tuna in water (no salt added)</li>
              <li>Eggs</li>
              <li>Pumpkin (small amounts)</li>
            </ul>

            <p>Always avoid toxic foods such as chocolate, onions, garlic, grapes, raisins, alcohol, and artificial sweeteners.</p>
          </section>

          <section>
            <h2>Easy Homemade Dog Treat Recipes</h2>

            <h3>Peanut Butter &amp; Oat Dog Treats</h3>
            <p><strong>Ingredients:</strong></p>
            <ul>
              <li>1 cup oats</li>
              <li>½ cup natural peanut butter</li>
              <li>1 egg</li>
            </ul>
            <p><strong>Instructions:</strong> Blend oats into flour. Mix all ingredients until dough forms. Roll out, cut into shapes, and bake at 350°F for 15–18 minutes. Let cool before serving.</p>

            <h3>Pumpkin Bites for Dogs</h3>
            <p><strong>Ingredients:</strong></p>
            <ul>
              <li>1 cup pumpkin puree</li>
              <li>2 eggs</li>
              <li>2 ½ cups oat flour</li>
            </ul>
            <p>Mix ingredients, form small balls, and bake at 350°F for 20 minutes. These treats are gentle on digestion and great for sensitive stomachs.</p>
          </section>

          <section>
            <h2>Simple Homemade Treats for Cats</h2>
            <p>Cats prefer protein-rich treats, so keep recipes simple and meaty.</p>

            <h3>Baked Chicken Cat Treats</h3>
            <p><strong>Ingredients:</strong></p>
            <ul>
              <li>1 cup cooked, shredded chicken</li>
              <li>1 egg</li>
            </ul>
            <p>Blend until smooth, spoon onto a baking sheet, and bake at 350°F for 12–15 minutes. Cool completely before serving.</p>

            <h3>Tuna &amp; Egg Cat Snacks</h3>
            <p>Mix canned tuna (in water) with one egg. Bake small portions until firm. These treats are perfect for special rewards.</p>
          </section>

          <section>
            <h2>Portion Control and Storage Tips</h2>
            <p>Homemade treats should be given in moderation. Treats should make up no more than 10% of your pet’s daily calorie intake.</p>

            <p>Store baked treats:</p>
            <ul>
              <li>In an airtight container for up to 5 days</li>
              <li>In the refrigerator for up to 2 weeks</li>
              <li>In the freezer for longer storage</li>
            </ul>

            <p>Always label and date your batches—future you will be grateful.</p>
          </section>

          <section>
            <h2>When to Talk to Your Vet</h2>
            <p>If your pet has food allergies, diabetes, kidney disease, or is on a prescription diet, consult your veterinarian before introducing homemade treats. What’s healthy for one pet may not be suitable for another.</p>
          </section>

          <footer>
            <h2>Final Thoughts</h2>
            <p>Homemade treats for dogs and cats are an easy way to show love while supporting your pet’s health. With simple recipes and safe ingredients, you can create nutritious snacks your pet will adore.</p>
            <p>Your pet won’t care if they’re not bakery-perfect—they’ll just care that you made them. And honestly, that’s the best ingredient of all.</p>
          </footer>
        </article>`,
        attachment: 'https://ik.imagekit.io/nijuxhsnp/website/HomemadeTreats%20for%20Dogs%20and%20Cats%20.jpg',
        isPublished: 1,
        publishedAt: new Date(),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 5,
        title: 'How to Bond with Your Pet: Activities to Strengthen Your Relationship',
        content: `<article>
       

          <p>Building a strong bond with your pet goes beyond daily care. While feeding, grooming, and vet visits are essential, true connection comes from shared experiences and quality time.</p>

          <p>Whether you have a playful dog, a curious cat, or a mix of both, strengthening your relationship with your pet leads to better behavior, reduced stress, and a happier home for everyone involved.</p>

          <section>
            <h2>Why Bonding With Your Pet Matters</h2>
            <p>A strong human-pet bond helps pets feel safe and understood. When pets trust their owners, they’re more confident, less anxious, and more responsive to training.</p>
            <p>For pet parents, bonding increases emotional well-being and creates a deeper sense of companionship. In short, bonding isn’t extra—it’s essential.</p>
          </section>

          <section>
            <h2>1. Make Daily Playtime a Priority</h2>
            <p>Play is one of the easiest and most effective ways to connect with your pet. Dogs enjoy fetch, tug-of-war, and interactive toys, while cats thrive on games that mimic hunting.</p>
            <ul>
              <li>Build trust</li>
              <li>Reduce boredom and stress</li>
              <li>Strengthen communication</li>
            </ul>
            <p>Consistency matters more than duration. Ten focused minutes beats an hour of distracted play.</p>
          </section>

          <section>
            <h2>2. Go on Adventures Together</h2>
            <p>Shared experiences create lasting bonds. For dogs, this might mean daily walks, hikes, or trips to pet-friendly parks. Letting your dog sniff and explore the world at their pace builds confidence and trust.</p>
            <p>For indoor cats, adventure can look different. Try supervised outdoor time with a harness, window perches, or new climbing shelves to keep things interesting.</p>
          </section>

          <section>
            <h2>3. Use Training as a Bonding Tool</h2>
            <p>Training isn’t just about obedience—it’s about communication. Teaching your pet commands or fun tricks using positive reinforcement builds mutual understanding and respect.</p>
            <ul>
              <li>Strengthens trust</li>
              <li>Improves focus</li>
              <li>Boosts confidence</li>
            </ul>
            <p>Nothing says best friends like celebrating a successful sit or high-five together.</p>
          </section>

          <section>
            <h2>4. Practice Calm, Intentional Touch</h2>
            <p>Physical affection can be incredibly bonding when done on your pet’s terms. Gentle brushing, petting, or massage helps pets relax and associate your presence with comfort.</p>
            <p>Pay attention to body language. Respecting boundaries builds trust faster than forcing affection.</p>
          </section>

          <section>
            <h2>5. Talk to Your Pet</h2>
            <p>Pets may not understand every word, but they recognize tone, consistency, and emotion. Talking to your pet during walks or quiet moments helps them feel secure.</p>
            <p>A calm, reassuring voice can reduce anxiety, especially in stressful situations.</p>
          </section>

          <section>
            <h2>6. Create Rituals and Routines</h2>
            <p>Pets thrive on routine. Daily rituals such as morning walks, evening playtime, or bedtime cuddles give pets something to look forward to and reinforce your bond.</p>
            <p>These predictable moments create trust and stability, especially for anxious or rescue pets.</p>
          </section>

          <section>
            <h2>7. Be Present and Patient</h2>
            <p>Bonding takes time, especially with shy or previously neglected pets. Be patient, consistent, and fully present.</p>
            <p>Trust is built in quiet moments as much as active ones.</p>
          </section>

          <footer>
            <h2>Final Thoughts</h2>
            <p>Bonding with your pet isn’t about doing more—it’s about doing things with intention. Simple activities, done consistently, strengthen your relationship in meaningful ways.</p>
            <p>Your pet doesn’t need perfection. They just need you—present, patient, and willing to meet them where they are.</p>
          </footer>
        </article>`,
        attachment: 'https://ik.imagekit.io/nijuxhsnp/website/How%20to%20Bond%20withYour%20Pet%20Activitie.jpg',
        isPublished: 1,
        publishedAt: new Date(),
        createdAt: new Date(),
        updatedAt: new Date()
      },
    ], {});



   
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(DATABASE_TABLES.FRONT.BLOG, null, {});
  }
};
