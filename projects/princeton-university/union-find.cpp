#include <array>

class Union
{
private:
  int ids[];

public:
  Union(int size) : ids(size)
  {

    for (int i = 0; i < size; i++)
    {
      ids[i] = i;
    }
  };

  ~Union() {

  };

  int root(int number)
  {
    return number;
  };

  bool connected()
  {
    return root(p) == root(q);
  };

  void union_(const int p, const int q)
  {
    const int i = root(q);
    const int j = root(p);

    ids[i] = j;
  };
}